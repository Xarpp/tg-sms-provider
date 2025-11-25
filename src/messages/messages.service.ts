import { Injectable, BadRequestException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TelegramService } from '../telegram/telegram.service';
import { SmsService } from '../sms/sms.service';
import { maskPhoneNumber } from '../common/utils/phone-mask.util';
import { validatePhoneE164 } from '../common/utils/phone-validator.util';

export interface SendMessageResult {
  method: 'telegram' | 'sms';
}

@Injectable()
export class MessagesService {
  private readonly logger = new Logger(MessagesService.name);

  constructor(
    private readonly telegramService: TelegramService,
    private readonly smsService: SmsService,
    private readonly configService: ConfigService,
  ) {}

  async sendMessage(phoneNumber: string, code: string): Promise<SendMessageResult> {
    // Validation of the E.164 format
    const validPhone = validatePhoneE164(phoneNumber);
    if (!validPhone) {
      throw new BadRequestException(
        'Invalid phone number format. Expected E.164 format (+1234567890)',
      );
    }

    // Trying to send via Telegram
    try {
      await this.telegramService.sendCode(validPhone, code);
      return { method: 'telegram' };
    } catch (telegramError) {
      this.logger.warn(
        `Telegram delivery failed for ${maskPhoneNumber(validPhone)}, trying SMS fallback: ${telegramError.message}`,
      );
    }

    // Fallback SMS
    const template = this.configService.get<string>('smsTemplate') || 'Ваш код: {code}';
    const messageText = this.applyTemplate(template, code);

    await this.smsService.sendSms(validPhone, messageText);
    return { method: 'sms' };
  }

  private applyTemplate(template: string, code: string): string {
    return template.replace(/{code}/g, code);
  }
}
