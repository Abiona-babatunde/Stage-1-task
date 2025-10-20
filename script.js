
document.addEventListener("DOMContentLoaded", () => {
  const timeElement = document.querySelector('[data-testid="test-user-time"]');

  // Show current time in milliseconds
  timeElement.textContent = Date.now();

  // Optional: Update every second
  setInterval(() => {
    timeElement.textContent = Date.now();
  }, 1000);
});


document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const successMessage = document.getElementById("successMessage");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subject = form.subject.value.trim();
      const message = form.message.value.trim();

      let valid = true;

      // Reset previous errors
      document.querySelectorAll(".error").forEach(err => err.textContent = "");

      // Name validation
      if (!name) {
        valid = false;
        document.getElementById("test-contact-error-name").textContent = "Full name is required.";
      }

      // Email validation
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        valid = false;
        document.getElementById("test-contact-error-email").textContent = "Enter a valid email address.";
      }

      // Subject validation
      if (!subject) {
        valid = false;
        document.getElementById("test-contact-error-subject").textContent = "Subject is required.";
      }

      // Message validation
      if (message.length < 10) {
        valid = false;
        document.getElementById("test-contact-error-message").textContent = "Message must be at least 10 characters.";
      }

      // Success message
      if (valid) {
        successMessage.hidden = false;
        form.reset();
        setTimeout(() => (successMessage.hidden = true), 4000);
      }
    });
  }
});
