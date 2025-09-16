// src/utils/validate.js
export default function validate(values) {
  const errors = {};

  // ✅ Email check
  if (!values.email) {
    errors.email = "Email is required";
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(values.email)) {
      errors.email = "Enter a valid email address";
    }
  }

  // ✅ Password check
  if (!values.password) {
    errors.password = "Password is required";
  } else if (values.password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  }
  // Add more rules if needed, e.g.:
  // else if (!/[A-Z]/.test(values.password)) {
  //   errors.password = "Password must contain a capital letter";
  // }

  return errors;
}
