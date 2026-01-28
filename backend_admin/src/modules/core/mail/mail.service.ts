import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { SentMessageInfo } from 'nodemailer';
import * as nodemailer from 'nodemailer';
import { MailConfigService } from './config/mail.config';

@Injectable()
export class MailService {
  private readonly _logger = new Logger(MailService.name);
  constructor(private readonly mailConfig: MailConfigService) {}
  async send(config): Promise<SentMessageInfo> {
    try {
      return await this.sendMail(config);
    } catch (error) {
      this._logger.error(error, error.stack);
      throw new InternalServerErrorException(error);
    }
  }
  async sendMail(config) {
    try {
      const { transport, defaults } = this.mailConfig.createMailerOptions();
      const transporter = nodemailer.createTransport(transport, defaults);
      return transporter.sendMail(config);
    } catch (error) {
      console.log(error);
      this._logger.error(error, error.stack);
      throw new InternalServerErrorException(error);
    }
  }
}
