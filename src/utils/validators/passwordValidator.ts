export function isValidPassword(pw: string): { valid: boolean; message?: string } {
  if (pw.length < 8) return { valid: false, message: 'Password must be at least 8 characters.' };
  if (!/[A-Z]/.test(pw)) return { valid: false, message: 'Must include an uppercase letter.' };
  if (!/[0-9]/.test(pw)) return { valid: false, message: 'Must include a number.' };
  return { valid: true };
}
