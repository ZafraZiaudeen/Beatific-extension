export const validateEmail = (email: string): string | undefined => {
  if (!email.trim()) {
    return "Email is required";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return "Oops! Email misfire!😅 Please double-check and try once more for a valid email. 📧🔁";
  }

  return undefined;
};

export const validateSettingEmail = (email: string): string | undefined => {
  if (!email.trim()) {
    return "Email is required";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return "Please enter a valid email address";
  }

  return undefined;
};

export const validatePassword = (password: string): string | undefined => {
  if (!password.trim()) {
    return "Password is required";
  }

  if (password.length < 6) {
    return "Password must be at least 6 characters long";
  }

  return undefined;
};

export const validateSettingPassword = (password: string): string | undefined => {
  if (!password.trim()) {
    return "Password is required";
  }

  if (password.length < 8) {
    return "Password must contain at least 8 characters, including UPPER/lowercase and numbers!";
  }

  const complexityRegex = /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/;
  if (!complexityRegex.test(password)) {
    return "Password must contain at least 8 characters, including UPPER/lowercase and numbers!";
  }

  return undefined;
};

export const validateRequired = (
  value: string,
  fieldName: string = "This field"
): string | undefined => {
  if (!value.trim()) {
    return `${fieldName} is required`;
  }

  return undefined;
};

export const validateLength = (
  value: string,
  min?: number,
  max?: number,
  fieldName: string = "This field"
): string | undefined => {
  if (min !== undefined && value.length < min) {
    return `${fieldName} must be at least ${min} characters`;
  }

  if (max !== undefined && value.length > max) {
    return `${fieldName} must be no more than ${max} characters`;
  }

  return undefined;
};

export const validateConfirmCode = (code: string): string | undefined => {
  if (!code.trim()) {
    return "Confirmation code is required";
  }

  if (code.length !== 6) {
    return "Confirmation code must be 6 digits";
  }

  if (!/^\d+$/.test(code)) {
    return "Confirmation code must contain only numbers";
  }

  return undefined;
};

export const validateName = (name: string): string | undefined => {
  if (!name.trim()) {
    return "Name is required";
  }

  if (name.trim().length < 2) {
    return "Name must be at least 2 characters";
  }

  return undefined;
};

export const validatePasswordMatch = (
  password: string,
  confirmPassword: string
): string | undefined => {
  if (password !== confirmPassword) {
    return "Passwords do not match";
  }

  return undefined;
};

export const validateDateOfBirth = (
  day: string,
  month: string,
  year: string
): string | undefined => {
  if (!day || !month || !year) {
    return "Complete date of birth is required";
  }

  const dayNum = parseInt(day);
  const monthNum = parseInt(month);
  const yearNum = parseInt(year);

  if (isNaN(dayNum) || isNaN(monthNum) || isNaN(yearNum)) {
    return "Invalid date of birth";
  }

  if (dayNum < 1 || dayNum > 31) {
    return "Day must be between 1 and 31";
  }

  if (monthNum < 1 || monthNum > 12) {
    return "Month must be between 1 and 12";
  }

  const currentYear = new Date().getFullYear();
  if (yearNum < 1900 || yearNum > currentYear) {
    return `Year must be between 1900 and ${currentYear}`;
  }

  return undefined;
};
