// Simple client-side gate for casual/private sharing only.
// This is NOT secure authentication: the password is visible in this file.
const PAGE_PASSWORD = "100824";

const form = document.getElementById("login-form");
const passwordInput = document.getElementById("password");
const error = document.getElementById("error");
const loginCard = document.getElementById("login-card");
const reveal = document.getElementById("reveal");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (passwordInput.value === PAGE_PASSWORD) {
    loginCard.hidden = true;
    reveal.hidden = false;
    document.body.classList.add("unlocked");
  } else {
    error.textContent = "That password doesn't match. Please try again.";
    passwordInput.value = "";
    passwordInput.focus();
  }
});
