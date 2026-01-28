import { Module } from '@nestjs/common';
import { MailService } from './mail.service';
import { MailConfigService } from './config/mail.config';

@Module({
  imports: [],
  providers: [MailService, MailConfigService],
  exports: [MailService],
})
export class MailModule {}
