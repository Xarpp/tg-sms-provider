import { Module } from '@nestjs/common';
import { MessagesController } from './messages.controller';
import { MessagesService } from './messages.service';
import { TelegramModule } from '../telegram/telegram.module';
import { SmsModule } from '../sms/sms.module';

@Module({
  imports: [TelegramModule, SmsModule],
  controllers: [MessagesController],
  providers: [MessagesService],
})
export class MessagesModule {}
