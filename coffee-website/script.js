// Show alert when user clicks "Order Now" button
document.addEventListener("DOMContentLoaded", function () {
  const orderButtons = document.querySelectorAll(".order-btn");

  orderButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      alert("Thanks for your interest! Online ordering will be available soon.");
    });
  });

  // Smooth scroll when nav links are clicked
  const navLinks = document.querySelectorAll("nav a[href^='#']");

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Contact form pop-up message
  const contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Thank you for your message! We'll get back to you soon.");
      contactForm.reset();
    });
  }
});
