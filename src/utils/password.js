export function checkPassword(password) {
  let errors = [];

  if (password.length < 10) {
    errors.push("Minimal 10 karakter");
  }
  if (!/[A-Z]/.test(password)) {
    errors.push("Harus ada huruf besar");
  }
  if (!/[0-9]/.test(password)) {
    errors.push("Harus ada angka");
  }
  if (!/[!@#$%^&*]/.test(password)) {
    errors.push("Harus ada simbol (!@#$%^&*)");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
