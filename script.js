const form = document.querySelector("#login-form");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const emailError = document.querySelector("#email-error");
const passwordError = document.querySelector("#password-error");
const formMessage = document.querySelector("#form-message");
const togglePassword = document.querySelector("#toggle-password");

togglePassword.addEventListener("click", () => {
  const isPasswordHidden = passwordInput.type === "password";
  passwordInput.type = isPasswordHidden ? "text" : "password";
  togglePassword.textContent = isPasswordHidden ? "Ocultar" : "Mostrar";
  togglePassword.setAttribute(
    "aria-label",
    isPasswordHidden ? "Ocultar senha" : "Mostrar senha"
  );
});

function showFieldError(input, errorElement, message) {
  errorElement.textContent = message;
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value;
  let isValid = true;

  showFieldError(emailInput, emailError, "");
  showFieldError(passwordInput, passwordError, "");
  formMessage.textContent = "";
  formMessage.className = "form-message";

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email) {
    showFieldError(emailInput, emailError, "Digite um e-mail fictício.");
    isValid = false;
  } else if (!emailPattern.test(email)) {
    showFieldError(emailInput, emailError, "Digite um formato de e-mail válido.");
    isValid = false;
  }

  if (!password) {
    showFieldError(passwordInput, passwordError, "Digite uma senha de demonstração.");
    isValid = false;
  } else if (password.length < 6) {
    showFieldError(passwordInput, passwordError, "Use pelo menos 6 caracteres.");
    isValid = false;
  }

  if (!isValid) {
    formMessage.textContent = "Confira os campos destacados.";
    formMessage.classList.add("error");
    return;
  }

  formMessage.textContent = "Demonstração concluída! Nenhum dado foi enviado ou salvo.";
  formMessage.classList.add("success");
  form.reset();
  passwordInput.type = "password";
  togglePassword.textContent = "Mostrar";
  togglePassword.setAttribute("aria-label", "Mostrar senha");
});