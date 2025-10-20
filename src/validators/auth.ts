export function validatePassword(password: string): string {
  if (password.length < 1) return 'Password is required';
  if (password.length < 8) return 'Password must be at least 8 characters';
  return '';
}

export function validateEmail(email: string): string {
  const emailRegex = /^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/;
  if (!email) return '';
  return emailRegex.test(email) ? '' : 'Email is invalid';
}

export function validatePhoneNumber(phoneNumber: string) {
  const phoneNumberRegex = /^(?:\+84|0)([0-9]{9,10})$/;
  if (!phoneNumber) return '';
  return phoneNumberRegex.test(phoneNumber) ? '' : 'Phone number is invalid';
}

export function validateRequired(value: unknown): string {
  return !value ? 'This value is required' : '';
}

export function validateNoSpecialChars(value: string): string {
  const regex =
    /^[a-zA-Z0-9\sÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯƠươẠ-ỹ]+$/u;
  return regex.test(value) ? '' : 'This value contains special characters';
}
