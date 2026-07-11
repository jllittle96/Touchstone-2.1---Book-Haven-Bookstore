// Book Haven Bookstore — script.js
// Touchstone 3.1: click/submit alerts
// Touchstone 3.2: sessionStorage for the shopping cart, localStorage for the
// contact form — built on top of the same alerts and buttons from 3.1.

document.addEventListener('DOMContentLoaded', function () {

  // Subscribe button (footer form, present on every page).
  // Listening for the form's "submit" event instead of the button's "click"
  // event means the browser's built-in required-field validation still runs
  // first — the alert only fires once the email field is actually filled in.
  var newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (event) {
      event.preventDefault();
      alert('Thank you for subscribing.');
    });
  }

  // ---- Gallery page: shopping cart (sessionStorage) ----

  var cartModal = document.getElementById('cart-modal');
  var viewCartBtn = document.getElementById('view-cart-btn');
  var closeCartBtn = document.getElementById('close-cart-btn');
  var cartList = document.getElementById('cart-items');
  var clearCartBtn = document.getElementById('clear-cart-btn');
  var processOrderBtn = document.getElementById('process-order-btn');

  // Reads the cart out of sessionStorage and redraws the <li> items in the
  // modal. sessionStorage only stores strings, so the list of item names is
  // saved as a JSON string and parsed back into an array here.
  function renderCartItems() {
    if (!cartList) return;
    var cartItems = JSON.parse(sessionStorage.getItem('cartItems')) || [];
    cartList.innerHTML = '';
    cartItems.forEach(function (itemName) {
      var li = document.createElement('li');
      li.textContent = itemName;
      cartList.appendChild(li);
    });
  }

  // Every "Add to Cart" button reads the item's name from its own product
  // card, adds it to the sessionStorage array, and still shows the same
  // alert from Touchstone 3.1.
  var addToCartButtons = document.querySelectorAll('.add-to-cart');
  addToCartButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var card = button.closest('.product-card');
      var itemName = card.querySelector('h3').textContent;

      var cartItems = JSON.parse(sessionStorage.getItem('cartItems')) || [];
      cartItems.push(itemName);
      sessionStorage.setItem('cartItems', JSON.stringify(cartItems));

      alert('Item added to the cart.');
    });
  });

  // View Cart button: redraw the list from sessionStorage, then reveal the
  // modal (still just toggling the "hidden" attribute, as in Touchstone 3.1).
  if (viewCartBtn && cartModal) {
    viewCartBtn.addEventListener('click', function () {
      renderCartItems();
      cartModal.hidden = false;
    });
  }
  if (closeCartBtn && cartModal) {
    closeCartBtn.addEventListener('click', function () {
      cartModal.hidden = true;
    });
  }

  // Clear Cart: remove the sessionStorage entry, redraw the (now empty)
  // list, and show the same alert from Touchstone 3.1.
  if (clearCartBtn) {
    clearCartBtn.addEventListener('click', function () {
      sessionStorage.removeItem('cartItems');
      renderCartItems();
      alert('Cart cleared.');
    });
  }

  // Process Order: same idea as Clear Cart — the order is "placed," so the
  // cart empties out too.
  if (processOrderBtn) {
    processOrderBtn.addEventListener('click', function () {
      sessionStorage.removeItem('cartItems');
      renderCartItems();
      alert('Thank you for your order.');
    });
  }

  // ---- About Us/Contact page: custom order form (localStorage) ----

  // Listening for "submit" (not the button's "click") means the browser's
  // required-field validation still runs first, same reasoning as the
  // newsletter form above.
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      var name = document.getElementById('full-name').value;
      var email = document.getElementById('email-address').value;
      var phone = document.getElementById('phone-number').value;
      var feedback = document.getElementById('message').value;
      var customOrder = document.getElementById('custom-order-checkbox').checked;

      var customerInfo = {
        name: name,
        email: email,
        phone: phone,
        feedback: feedback,
        customOrder: customOrder
      };

      // Saved under the customer's name, same pattern as the sample
      // submission, so it's easy to find in the browser's localStorage panel.
      localStorage.setItem(name, JSON.stringify(customerInfo));

      alert('Thank you for your message.');
    });
  }

});
