import { Module } from '@nestjs/common';
import { Controller, Get } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ProductsModule } from './products/products.module';
import { InsurersModule } from './insurers/insurers.module';
import { LeadsModule } from './leads/leads.module';
import { QuotesModule } from './quotes/quotes.module';
import { PoliciesModule } from './policies/policies.module';
import { ClaimsModule } from './claims/claims.module';
import { BillingModule } from './billing/billing.module';
import { CommsModule } from './comms/comms.module';
import { FilesModule } from './files/files.module';
import { ReportsModule } from './reports/reports.module';
import { WebhooksModule } from './webhooks/webhooks.module';
import { AdminModule } from './admin/admin.module';
import { MpesaModule } from './mpesa/mpesa.module';
import { SmsModule } from './sms/sms.module';
import { EmailModule } from './email/email.module';

@Controller('keepalive')
export class KeepAliveController {
  @Get()
  ping() {
    return { status: 'ok', time: new Date().toISOString() };
  }
}

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    UsersModule,
    ProductsModule,
    InsurersModule,
    LeadsModule,
    QuotesModule,
    PoliciesModule,
    ClaimsModule,
    BillingModule,
    CommsModule,
    FilesModule,
    ReportsModule,
    WebhooksModule,
    AdminModule,
    MpesaModule,
    SmsModule,
    EmailModule,
  ],
  controllers: [AppController, KeepAliveController],
  providers: [AppService],
})
export class AppModule {}
