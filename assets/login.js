const form = document.getElementById("loginForm");
const loginField = document.getElementById("login");
const password = document.getElementById("password");
const remember = document.getElementById("remember");
const showBox = form.querySelector("[data-show]");
const success = document.getElementById("successMessage");
const fields = [loginField, password];
const themeToggle = document.getElementById("themeToggle");

// Show or hide the password
showBox.addEventListener("change", () => {
  password.type = showBox.checked ? "text" : "password";
});

// Fill in a remembered username
try {
  const savedName = localStorage.getItem("username");
  if (savedName) {
    loginField.value = savedName;
    remember.checked = true;
  }
} catch (e) {}

// Check one field and show any error
function validate(field) {
  const label = field.labels[0].textContent.replace("*", "").trim();
  const error = field.value.trim() ? "" : `${label} is required.`;
  document.getElementById(`${field.id}-error`).textContent = error;
  field.classList.toggle("is-invalid", error !== "");
  field.classList.toggle("is-valid", error === "");
  field.setAttribute("aria-invalid", error !== "");
  return error === "";
}

fields.forEach((field) => {
  field.addEventListener("blur", () => validate(field));
  field.addEventListener("input", () => {
    success.hidden = true;
    if (field.classList.contains("is-invalid")) validate(field);
  });
});

// Submit
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const invalid = fields.filter((field) => !validate(field));
  if (invalid.length) return invalid[0].focus();

  // Save the username only, never the password
  try {
    localStorage.setItem("username", remember.checked ? loginField.value.trim() : "");
  } catch (e) {}

  // Clear the form
  form.reset();
  password.type = "password";
  fields.forEach((field) => {
    field.classList.remove("is-valid");
    field.removeAttribute("aria-invalid");
  });
  success.hidden = false;
  success.focus();
});