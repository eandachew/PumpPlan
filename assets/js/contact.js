const form = document.getElementById("contactForm");
const fields = [...form.querySelectorAll("input[required], textarea[required]")];
const message = document.getElementById("message");
const charCount = document.getElementById("charCount");
const success = document.getElementById("successMessage");
const themeToggle = document.getElementById("themeToggle");

// Live character counter
function updateCount() {
  charCount.textContent = `${message.value.length} / 500 characters`;
}
message.addEventListener("input", updateCount);

// Check one field and show any error
function validate(field) {
  const label = field.labels[0].textContent.replace("*", "").trim();
  const value = field.value.trim();
  let error = "";

  if (!value) error = `${label} is required.`;
  else if (field.id === "email" && !/^\S+@\S+\.\S+$/.test(value))
    error = "Enter an email address like name@example.com.";
  else if (field.minLength > 0 && value.length < field.minLength)
    error = `${label} must be at least ${field.minLength} characters.`;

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

  // Clear the form
  form.reset();
  updateCount();
  fields.forEach((field) => {
    field.classList.remove("is-valid");
    field.removeAttribute("aria-invalid");
  });
  success.hidden = false;
  success.focus();
});