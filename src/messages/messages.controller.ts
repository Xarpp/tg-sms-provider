import { Controller, Post, Query, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { MessagesService } from './messages.service';
import { ApiKeyGuard } from '../common/guards/api-key.guard';
import { SendMessageDto } from './dto/send-message.dto';

@Controller('messages')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post('send')
  @UseGuards(ApiKeyGuard)
  @HttpCode(HttpStatus.OK)
  async sendMessage(@Query() req: SendMessageDto) {
    const result = await this.messagesService.sendMessage(req.to, req.code);

    return {
      success: true,
      method: result.method,
      message: `Code sent successfully.`,
    };
  }
}
