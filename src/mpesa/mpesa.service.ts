import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import { StkPushResponseDto } from './mpesa.controller';

@Injectable()
export class MpesaService {
  private readonly logger = new Logger(MpesaService.name);

  async getAccessToken(): Promise<string> {
    // Replace with your actual M-Pesa credentials from env
    const consumerKey = process.env.MPESA_CONSUMER_KEY;
    const consumerSecret = process.env.MPESA_CONSUMER_SECRET;
    const auth = Buffer.from(`${consumerKey}:${consumerSecret}`).toString(
      'base64',
    );
    const url =
      'https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials';
    const res = await axios.get(url, {
      headers: { Authorization: `Basic ${auth}` },
    });
    const { access_token } = res.data as { access_token: string };
    return access_token;
  }

  async stkPush({
    phone,
    amount,
    accountReference,
    transactionDesc,
  }: {
    phone: string;
    amount: number;
    accountReference: string;
    transactionDesc: string;
  }): Promise<StkPushResponseDto> {
    const accessToken = await this.getAccessToken();
    const url =
      'https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest';
    const payload = {
      BusinessShortCode: process.env.MPESA_SHORTCODE,
      Password: process.env.MPESA_PASSKEY, // Should be base64 encoded (Shortcode+Passkey+Timestamp)
      Timestamp: this.getTimestamp(),
      TransactionType: 'CustomerPayBillOnline',
      Amount: amount,
      PartyA: phone,
      PartyB: process.env.MPESA_SHORTCODE,
      PhoneNumber: phone,
      CallBackURL:
        process.env.MPESA_CALLBACK_URL ||
        'https://yourdomain.com/mpesa/callback',
      AccountReference: accountReference,
      TransactionDesc: transactionDesc,
    };
    const res = await axios.post(url, payload, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    const data = res.data as {
      MerchantRequestID?: string;
      CheckoutRequestID?: string;
      ResponseCode?: string;
      ResponseDescription?: string;
      CustomerMessage?: string;
      [key: string]: any;
    };
    return {
      success: true,
      message: 'STK Push initiated',
      data,
    };
  }

  getTimestamp(): string {
    const now = new Date();
    return (
      now.getFullYear().toString() +
      (now.getMonth() + 1).toString().padStart(2, '0') +
      now.getDate().toString().padStart(2, '0') +
      now.getHours().toString().padStart(2, '0') +
      now.getMinutes().toString().padStart(2, '0') +
      now.getSeconds().toString().padStart(2, '0')
    );
  }
}
