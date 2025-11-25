import { Injectable } from '@nestjs/common';
import { RedSmsProvider } from './providers/redsms.provider';

@Injectable()
export class SmsService {
  constructor(private readonly redSmsProvider: RedSmsProvider) {}

  async sendSms(phoneNumber: string, text: string): Promise<void> {
    return this.redSmsProvider.sendSms(phoneNumber, text);
  }
}
