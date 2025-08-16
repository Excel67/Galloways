import { Controller, Post, Body } from '@nestjs/common';
import { MpesaService } from './mpesa.service';
// DTO for STK Push response
export interface StkPushResponseDto {
  success: boolean;
  message: string;
  data?: {
    MerchantRequestID?: string;
    CheckoutRequestID?: string;
    ResponseCode?: string;
    ResponseDescription?: string;
    CustomerMessage?: string;
    [key: string]: any;
  };
}

@Controller('mpesa')
export class MpesaController {
  constructor(private readonly mpesaService: MpesaService) {}

  @Post('stkpush')
  async stkPush(
    @Body()
    body: {
      phone: string;
      amount: number;
      accountReference: string;
      transactionDesc: string;
    },
  ): Promise<StkPushResponseDto> {
    return await this.mpesaService.stkPush(body);
  }
}
