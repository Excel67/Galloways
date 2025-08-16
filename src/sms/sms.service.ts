import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class SmsService {
  private readonly logger = new Logger(SmsService.name);

  async sendSms(
    to: string,
    message: string,
  ): Promise<{
    success: boolean;
    message: string;
    data?: Record<string, unknown>;
  }> {
    const username = process.env.AFRICASTALKING_USERNAME;
    const apiKey = process.env.AFRICASTALKING_API_KEY;
    const url = 'https://api.africastalking.com/version1/messaging';
    const payload = new URLSearchParams();
    payload.append('username', username || '');
    payload.append('to', to);
    payload.append('message', message);
    const res = await axios.post(url, payload, {
      headers: {
        apiKey: apiKey,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
    const data: Record<string, unknown> =
      typeof res.data === 'object' ? res.data : {};
    return {
      success: true,
      message: 'SMS sent',
      data,
    };
  }
}
