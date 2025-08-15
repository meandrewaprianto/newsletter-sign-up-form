const form = document.getElementById("subscribe-form");
const email = document.getElementById("email");
const main = document.getElementById("main");
const success = document.getElementById("success");
const errorMsg = document.getElementById("error");
const logoPage = document.getElementById("logo");
const registeredEmail = document.getElementById("registered-email");
const dismissBtn = document.getElementById("dismiss-page");

let emailRegister = "";
errorMsg.textContent = "";

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const isRequiredEmailValid = checkRequired(email);
  let isFormValid = isRequiredEmailValid;

  if (isRequiredEmailValid) {
    isFormValid = checkEmail(email);
  }

  if (isFormValid) {
    errorMsg.textContent = "";
    form.reset();

    success.classList.remove("hidden");
    logoPage.classList.add("hidden");
    main.classList.add("hidden");

    registeredEmail.textContent = emailRegister;
  }
});

dismissBtn.addEventListener("click", () => {
  logoPage.classList.remove("hidden");
  main.classList.remove("hidden");

  success.classList.add("hidden");
});

function checkRequired(input) {
  let isValid = true;
  if (input.value.trim() === "") {
    showError(input, `${formatFieldName(input)} is required`);
    isValid = false;
  }

  return isValid;
}

function checkEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailRegex.test(email.value.trim())) {
    emailRegister = email.value;
    showSuccess(email);
    return true;
  } else {
    showError(email, "Valid email required");
    return false;
  }
}

function formatFieldName(input) {
  return input.id.charAt(0).toUpperCase() + input.id.slice(1);
}

function showError(input, message) {
  const formGroup = input.parentElement;
  formGroup.className = "form-group error";
  errorMsg.textContent = message;
}

function showSuccess(input) {
  const formGroup = input.parentElement;
  formGroup.className = "form-group";
}
