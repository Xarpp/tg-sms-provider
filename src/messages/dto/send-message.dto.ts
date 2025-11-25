import { IsString, IsNotEmpty, Matches, Length, IsOptional } from 'class-validator';
import { Transform } from 'class-transformer';

export class SendMessageDto {
  @Transform(({ value }) => (value?.startsWith('+') ? value : `+${value}`))
  @IsString()
  @IsNotEmpty()
  @Matches(/^\+[1-9]\d{6,14}$/, {
    message: 'Phone number must be in E.164 format (+1234567890)',
  })
  to: string;

  @IsString()
  @IsNotEmpty()
  @Length(4, 8)
  @Matches(/^\d+$/, { message: 'Code must contain only digits' })
  code: string;

  @IsOptional()
  @IsString()
  from?: string; // Optional
}
