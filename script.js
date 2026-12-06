if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.style.scrollBehavior = "smooth";
}document.querySelectorAll(".account-form").forEach(function (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    form.querySelector('[role="status"]').textContent =
      "This is a demo. No email was sent and no account was created.";
  });
});