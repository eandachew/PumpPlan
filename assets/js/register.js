const form = document.getElementById("registerForm");
const fields = [...form.querySelectorAll("input[required]")];
const success = document.getElementById("successMessage");
const showBox = form.querySelector("[data-show]");
const strength =  document.getElementById("strength");
const strengthText = document.getElementById("strengthText");


//show or hide both passwords
function updatePasswords() {
    const type = showBox.checked ? "text" : "password";
    document.getElementById("password").type = type;
    document.getElementById("passwordConfirm").type = type;
}
showBox.addEventListener("change", updatePasswords);

//password strength
document.getElementById("password").addEventListener("input", (e) => {
    const v = e.target.value;
    const score = [v.length >= 8, /[a-z]/.test(v) && /[A-Z]/.test(v), /\d/.test(v), /[^A-Za-z0-9]/.test(v)]
      .filter(Boolean).length;
    strength.value=score;
    strengthText.textContent="Strength: " + ["very weak", "weak", "fair", "good", "strong"][score];
});

//check one field and show any error
function validate(field) {
    const labelEl = field.labels && field.labels[0];
    const label = labelEl ? labelEl.textContent.replace("*","").trim() : field.name;
    const value = field.value.trim();
    let error = "";

    if (!value) error = `${label} is required.`;
    else if (field.dataset.match && field.value !== document.getElementById(field.dataset.match).value)
        error = `${label} does not match.`;
    else if (field.id.startsWith("email") && !/^\S+@\S+\.\S+$/.test(value))
        error = "Enter an email address like name@example.com.";
    else if (field.minLength > 0 && value.length < field.minLength)
        error = `${label} must be at least ${field.minLength} characters.`;
    else if (field.validity.patternMismatch) error = field.dataset.hint;

    document.getElementById(`${field.id}-error`).textContent = error;
    field.classList.toggle("is-invalid", error !== "");
    field.classList.toggle("is-valid", error === "");
    field.setAttribute("aria-invalid", error !== "");
    return error === "";
}

//check when leaving a field and while fixing it 
fields.forEach((field) => {
  field.addEventListener("blur", () => {
    validate(field);
    const partner = form.querySelector(`[data-match="${field.id}"]`);
    if (partner?.value) validate(partner);
  });
  field.addEventListener("input", () => {
    success.hidden = true;
    if (field.classList.contains("is-invalid")) validate(field);
    // Re-check the "again" box if the original changes
    const partner = form.querySelector(`[data-match="${field.id}"]`);
    if (partner?.value) validate(partner);
  });
});

//submit 
form.addEventListener("submit", (event) => {
    event.preventDefault();
  const invalid = fields.filter((field) => !validate(field));
  if (invalid.length) return invalid[0].focus();

  // Clear the form
  form.reset();
  updatePasswords();
  fields.forEach((field) => {
    field.classList.remove("is-valid");
    field.classList.remove("is-invalid");
    field.removeAttribute("aria-invalid");
  });
  strength.value = 0;
  strengthText.textContent = "At least 8 characters, with a letter and a number.";
  success.hidden = false;
  success.focus();
});