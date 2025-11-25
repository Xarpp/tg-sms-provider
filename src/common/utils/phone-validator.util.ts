/**
 * Validates phone number in E.164 format
 * @param phoneNumber - Phone number to validate
 * @returns phone number if valid, null otherwise
 * @example
 * validatePhoneE164('+1234567890') // returns '+1234567890'
 * validatePhoneE164('1234567890') // returns null
 */
export function validatePhoneE164(phoneNumber: string): string | null {
  const e164Regex = /^\+[1-9]\d{6,14}$/;
  return e164Regex.test(phoneNumber) ? phoneNumber : null;
}
