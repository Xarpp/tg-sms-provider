import { Module } from '@nestjs/common';
import { SmsService } from './sms.service';
import { RedSmsProvider } from './providers/redsms.provider';

@Module({
  providers: [SmsService, RedSmsProvider],
  exports: [SmsService],
})
export class SmsModule {}
