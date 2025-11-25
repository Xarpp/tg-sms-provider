export interface SmsProvider {
  /**
   * Sending an SMS message
   * @param phoneNumber - Recipient's phone number
   * @param text - Message text
   * @returns Promise<void>
   * @throws Error if sending failed
   */
  sendSms(phoneNumber: string, text: string): Promise<void>;
}
