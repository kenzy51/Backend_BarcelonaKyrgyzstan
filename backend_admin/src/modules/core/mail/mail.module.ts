import { Module } from '@nestjs/common';
import { MailService } from './mail.service';
import { MailConfigService } from './config/mail.config';
import { MailerModule } from '@nestjs-modules/mailer';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    MailerModule.forRootAsync({
      imports: [ConfigModule],
      useClass: MailConfigService,
    }),
  ],
  providers: [MailService, MailConfigService],
  exports: [MailService],
})
export class MailModule {}
