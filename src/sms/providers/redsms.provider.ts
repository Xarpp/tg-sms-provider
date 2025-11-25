import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { AxiosInstance } from 'axios';
import * as crypto from 'crypto';
import { SmsProvider } from '../interfaces/sms-provider.interface';
import { maskPhoneNumber } from '../../common/utils/phone-mask.util';

@Injectable()
export class RedSmsProvider implements SmsProvider {
  private readonly logger = new Logger(RedSmsProvider.name);
  private readonly login: string;
  private readonly apiKey: string;
  private readonly apiUrl: string;
  private readonly timeout: number;
  private readonly from: string;
  private readonly axiosInstance: AxiosInstance;

  constructor(private readonly configService: ConfigService) {
    this.login = this.configService.get<string>('redSms.login');
    this.apiKey = this.configService.get<string>('redSms.apiKey');
    this.apiUrl = this.configService.get<string>('redSms.apiUrl');
    this.timeout = this.configService.get<number>('http.timeout', 10000);
    this.from = this.configService.get<string>('redSms.from');

    this.axiosInstance = axios.create({
      baseURL: this.apiUrl,
      timeout: this.timeout,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  private generateSecret(timestamp: number): string {
    const data = timestamp + this.apiKey;
    return crypto.createHash('md5').update(data).digest('hex');
  }

  async sendSms(phoneNumber: string, text: string): Promise<void> {
    try {
      this.logger.log(`Sending SMS. Provider: RedSMS. Number: ${maskPhoneNumber(phoneNumber)}`);

      const timestamp = Math.floor(Date.now() / 1000);
      const secret = this.generateSecret(timestamp);
      const response = await this.axiosInstance.post(
        '/api/message',
        {
          route: 'sms',
          from: this.from,
          to: phoneNumber,
          text: text,
        },
        {
          headers: {
            login: this.login,
            ts: timestamp.toString(),
            secret: secret,
          },
        },
      );

      if (!response.data.success) {
        const errors = response.data.errors || [];
        const errorMessage =
          errors.length > 0 ? JSON.stringify(errors) : JSON.stringify(response.data);
        throw new Error(`RedSMS returned error: ${errorMessage}`);
      }

      this.logger.log(
        `Successfully sent SMS. Provider: RedSMS. Number: ${maskPhoneNumber(phoneNumber)}. UUID: ${response.data.items?.[0]?.uuid}`,
      );
    } catch (error) {
      if (error.response?.data) {
        const errorData = error.response.data;
        const errorMsg = errorData.error_message || JSON.stringify(errorData);
        throw new Error(`RedSMS: ${errorMsg}`);
      } else {
        throw new Error(`RedSMS: ${error.message}`);
      }
    }
  }
}
