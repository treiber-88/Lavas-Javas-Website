// Lava's Coffee — small behaviours shared by every page.

// Mobile navigation toggle
(function () {
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  if (!header || !toggle) return;

  toggle.addEventListener("click", function () {
    var open = header.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
})();

// PROTOTYPE ONLY: forms are visual. Nothing is sent anywhere.
// Each form shows its confirmation message (data-confirmation) on submit.
// Replace this block when the forms are wired to a real service.
(function () {
  var forms = document.querySelectorAll("form[data-confirmation]");
  Array.prototype.forEach.call(forms, function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var message = form.parentNode.querySelector(".form-message");
      if (message) message.textContent = form.getAttribute("data-confirmation");
      form.reset();
    });
  });
})();

// PROTOTYPE ONLY: buttons marked data-inactive do nothing yet (e.g. event registration).
(function () {
  var inactive = document.querySelectorAll("[data-inactive]");
  Array.prototype.forEach.call(inactive, function (el) {
    el.addEventListener("click", function (event) {
      event.preventDefault();
    });
  });
})();
