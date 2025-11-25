import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { AxiosInstance } from 'axios';
import { maskPhoneNumber } from '../common/utils/phone-mask.util';

@Injectable()
export class TelegramService {
  private readonly logger = new Logger(TelegramService.name);
  private readonly apiUrl: string;
  private readonly apiToken: string;
  private readonly ttl: number;
  private readonly timeout: number;
  private readonly axiosInstance: AxiosInstance;

  constructor(private readonly configService: ConfigService) {
    this.apiUrl = this.configService.get<string>('telegram.apiUrl');
    this.apiToken = this.configService.get<string>('telegram.apiToken');
    this.ttl = this.configService.get<number>('telegram.ttl', 300);
    this.timeout = this.configService.get<number>('http.timeout', 10000);

    this.axiosInstance = axios.create({
      baseURL: this.apiUrl,
      timeout: this.timeout,
    });
  }

  async sendCode(phoneNumber: string, code: string): Promise<void> {
    try {
      this.logger.log(
        `Sending code. Provider: Telegram. Number: ${maskPhoneNumber(phoneNumber)}`,
      );

      const response = await this.axiosInstance.post(
        '/sendVerificationMessage',
        {
          phone_number: phoneNumber,
          code: code,
          ttl: this.ttl,
        },
        {
          headers: {
            Authorization: `Bearer ${this.apiToken}`,
          },
        },
      );

      if (!response.data.ok) {
        const errorMsg = response.data.error || JSON.stringify(response.data);
        throw new Error(errorMsg);
      }

      this.logger.log(
        `Successfully sent code. Provider: Telegram. Number: ${maskPhoneNumber(phoneNumber)}, request_id: ${response.data.result?.request_id}`,
      );
    } catch (error) {
      if (error.response?.data) {
        const errorData = error.response.data;
        const errorMsg = errorData.error || JSON.stringify(errorData);
        throw new Error(`Telegram: ${errorMsg}`);
      } else {
        throw new Error(`Telegram: ${error.message}`);
      }
    }
  }
}
