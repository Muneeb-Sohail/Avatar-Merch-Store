// registration.js - validated order request form
const form = document.getElementById("booking-form");
const commentsBox = document.getElementById("comments");
const counter = document.getElementById("char-count");
const confirmation = document.getElementById("confirmation");
const MAX_COMMENTS = 200;

function setError(fieldId, message) {
  const field = document.getElementById(fieldId);
  const errorEl = document.getElementById(fieldId + "-error");
  errorEl.textContent = message;
  if (field) {
    field.classList.toggle("invalid", message !== "");
  }
  return message === ""; // true when the field is valid
}

function isValidEmail(text) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);
}

// Returns a Date at local midnight for a yyyy-mm-dd string
function parseDate(text) {
  const parts = text.split("-");
  return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
}

function validateForm() {
  let valid = true;
  const name = document.getElementById("fullname").value.trim();
  valid =
    setError("fullname", name === "" ? "Please enter your full name." : "") &&
    valid;

  const email = document.getElementById("email").value.trim();
  if (email === "") {
    valid = setError("email", "Email is required.") && valid;
  } else if (!isValidEmail(email)) {
    valid =
      setError("email", "Enter a valid email like name@example.com.") && valid;
  } else {
    setError("email", "");
  }

  const ageText = document.getElementById("age").value.trim();
  const age = Number(ageText);
  if (ageText === "") {
    valid = setError("age", "Age is required.") && valid;
  } else if (!Number.isInteger(age)) {
    valid = setError("age", "Age must be a whole number.") && valid;
  } else if (age < 16 || age > 65) {
    valid = setError("age", "Age must be between 16 and 65.") && valid;
  } else {
    setError("age", "");
  }

  const dateText = document.getElementById("date").value;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (dateText === "") {
    valid = setError("date", "Please choose a date.") && valid;
  } else if (parseDate(dateText) < today) {
    valid = setError("date", "The date cannot be in the past.") && valid;
  } else {
    setError("date", "");
  }

  valid =
    setError(
      "city",
      document.getElementById("city").value === ""
        ? "Please select a city."
        : "",
    ) && valid;

  const checked = form.querySelectorAll('input[name="options"]:checked');
  valid =
    setError(
      "options",
      checked.length === 0 ? "Choose at least one order option." : "",
    ) && valid;

  const len = commentsBox.value.length;
  valid =
    setError(
      "comments",
      len > MAX_COMMENTS
        ? "Comments are limited to " + MAX_COMMENTS + " characters."
        : "",
    ) && valid;
  return valid;
}

function showConfirmation() {
  const list = document.getElementById("confirmation-list");
  list.textContent = "";
  const options = Array.from(
    form.querySelectorAll('input[name="options"]:checked'),
  ).map(function (c) {
    return c.value;
  });
  const lines = [
    "Name: " + document.getElementById("fullname").value.trim(),
    "Email: " + document.getElementById("email").value.trim(),
    "Age: " + Number(document.getElementById("age").value),
    "Preferred delivery date: " + document.getElementById("date").value,
    "Delivery city: " + document.getElementById("city").value,
    "Delivery method: " +
      form.querySelector('input[name="delivery"]:checked').value,
    "Order options: " + options.join(", "),
    "Comments: " + (commentsBox.value.trim() || "None"),
  ];
  for (const text of lines) {
    const li = document.createElement("li");
    li.textContent = text;
    list.appendChild(li);
  }
  confirmation.hidden = false;
}

function updateCount() {
  const len = commentsBox.value.length;
  counter.textContent = len + " / " + MAX_COMMENTS;
  counter.style.color = len > MAX_COMMENTS ? "#ffad78" : "";
  if (len > MAX_COMMENTS) {
    setError(
      "comments",
      "Comments are limited to " + MAX_COMMENTS + " characters.",
    );
  } else {
    setError("comments", "");
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // no page reload
  if (validateForm()) {
    showConfirmation();
  } else {
    confirmation.hidden = true;
  }
});
form.addEventListener("reset", function () {
  ["fullname", "email", "age", "date", "city", "options", "comments"].forEach(
    function (id) {
      setError(id, "");
    },
  );
  confirmation.hidden = true;
  document.getElementById("confirmation-list").textContent = "";
  counter.textContent = "0 / " + MAX_COMMENTS;
  counter.style.color = "";
});
commentsBox.addEventListener("input", updateCount);
document.getElementById("city").addEventListener("change", function () {
  setError("city", "");
});
