// Book Haven Bookstore — script.js
// Touchstone 3.1: simple click/submit alerts (no cart or storage logic yet)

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

  // Gallery page: every "Add to Cart" button shows the same alert.
  // No cart logic yet — that comes in a later touchstone.
  var addToCartButtons = document.querySelectorAll('.add-to-cart');
  addToCartButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      alert('Item added to the cart.');
    });
  });

  // Gallery page: View Cart / close buttons just show and hide the modal box
  // so there's a way to reach the Clear Cart and Process Order buttons inside
  // it. This is only toggling the "hidden" attribute — no cart storage logic.
  var viewCartBtn = document.getElementById('view-cart-btn');
  var closeCartBtn = document.getElementById('close-cart-btn');
  var cartModal = document.getElementById('cart-modal');
  if (viewCartBtn && cartModal) {
    viewCartBtn.addEventListener('click', function () {
      cartModal.hidden = false;
    });
  }
  if (closeCartBtn && cartModal) {
    closeCartBtn.addEventListener('click', function () {
      cartModal.hidden = true;
    });
  }

  // Gallery page: Clear Cart button
  var clearCartBtn = document.getElementById('clear-cart-btn');
  if (clearCartBtn) {
    clearCartBtn.addEventListener('click', function () {
      alert('Cart cleared.');
    });
  }

  // Gallery page: Process Order button
  var processOrderBtn = document.getElementById('process-order-btn');
  if (processOrderBtn) {
    processOrderBtn.addEventListener('click', function () {
      alert('Thank you for your order.');
    });
  }

  // About Us/Contact page: Submit button on the contact form.
  // Same reasoning as the newsletter form above — listening for "submit"
  // lets the browser's required-field validation run first.
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      alert('Thank you for your message.');
    });
  }

});
