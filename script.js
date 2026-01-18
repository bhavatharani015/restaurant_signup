const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const submitBtn = document.getElementById("submitBtn");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

/* Track touched fields */
let nameTouched = false;
let emailTouched = false;
let passwordTouched = false;

/* Name validation */
function validateName(showError = false) {
  if (nameInput.value.trim() === "") {
    if (showError) nameError.textContent = "Name is required";
    return false;
  }
  nameError.textContent = "";
  return true;
}

/* Email validation */
function validateEmail(showError = false) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!pattern.test(emailInput.value)) {
    if (showError) emailError.textContent = "Enter a valid email address";
    return false;
  }
  emailError.textContent = "";
  return true;
}

/* Strong password validation */
function validatePassword(showError = false) {
  const pattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&])[A-Za-z\d@$!%*?#&]{8,}$/;

  if (!pattern.test(passwordInput.value)) {
    if (showError)
      passwordError.textContent =
        "8+ chars, uppercase, lowercase, number & special character required";
    return false;
  }
  passwordError.textContent = "";
  return true;
}

/* Check form validity without forcing errors */
function checkForm() {
  const isValid =
    validateName() &&
    validateEmail() &&
    validatePassword();

  submitBtn.disabled = !isValid;

  if (isValid) {
    submitBtn.classList.add("enabled");
  } else {
    submitBtn.classList.remove("enabled");
  }
}

/* Mark fields as touched */
nameInput.addEventListener("blur", () => {
  nameTouched = true;
  validateName(true);
  checkForm();
});

emailInput.addEventListener("blur", () => {
  emailTouched = true;
  validateEmail(true);
  checkForm();
});

passwordInput.addEventListener("blur", () => {
  passwordTouched = true;
  validatePassword(true);
  checkForm();
});

/* Validate while typing ONLY if touched */
nameInput.addEventListener("input", () => {
  if (nameTouched) validateName(true);
  checkForm();
});

emailInput.addEventListener("input", () => {
  if (emailTouched) validateEmail(true);
  checkForm();
});

passwordInput.addEventListener("input", () => {
  if (passwordTouched) validatePassword(true);
  checkForm();
});

/* Submit */
document.getElementById("registerForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Registration successful 🍽️");
});
