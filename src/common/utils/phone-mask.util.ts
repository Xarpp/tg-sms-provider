/**
 * Masks a phone number +1234567890 -> +123****890
 *
 * @param phoneNumber - Phone number
 * @returns Masked phone number
 */
export function maskPhoneNumber(phoneNumber: string): string {
  if (!phoneNumber || phoneNumber.length < 8) {
    return '****';
  }

  const match = phoneNumber.match(/^(\+\d{1,3})\d+(\d{3,4})$/);

  if (match) {
    return `${match[1]}****${match[2]}`;
  }

  return '****';
}
