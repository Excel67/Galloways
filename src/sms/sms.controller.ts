import { Controller, Post, Body } from '@nestjs/common';
import { SmsService } from './sms.service';
// DTO for SMS response
export interface SmsResponseDto {
  success: boolean;
  message: string;
  data?: any;
}

@Controller('sms')
export class SmsController {
  constructor(private readonly smsService: SmsService) {}

  @Post('send')
  async send(
    @Body() body: { to: string; message: string },
  ): Promise<SmsResponseDto> {
    const response = await this.smsService.sendSms(body.to, body.message);
    return {
      success: response.success,
      message: response.message,
      data: response.data ?? {},
    };
  }
}
