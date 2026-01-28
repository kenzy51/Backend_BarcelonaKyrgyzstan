import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { ISendMailOptions, MailerService } from '@nestjs-modules/mailer';
import { SentMessageInfo } from 'nodemailer';
import * as nodemailer from 'nodemailer';
import { google } from 'googleapis';
import process from 'process';

@Injectable()
export class MailService {
  private readonly _logger = new Logger(MailService.name);
  constructor(private readonly mailerService: MailerService) {}
  async send(config: ISendMailOptions): Promise<SentMessageInfo> {
    try {
      return await this.mailerService.sendMail(config);
    } catch (error) {
      this._logger.error(error, error.stack);
      throw new InternalServerErrorException(error);
    }
  }
  async sendMail(config: ISendMailOptions) {
    const OAuth2 = google.auth.OAuth2;
    try {
      const oauth2Client = new OAuth2(
        process.env.GOOGLE_APP_ID,
        process.env.GOOGLE_APP_SECRET,
        process.env.GOOGLE_REDIRECT_URI,
      );

      oauth2Client.setCredentials({
        refresh_token: process.env.EMAIL_REFRESH_TOKEN,
      });
      const transport = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          type: 'OAuth2',
          user: process.env.EMAIL_USERNAME,
          clientId: process.env.GOOGLE_APP_ID,
          clientSecret: process.env.GOOGLE_APP_SECRET,
          refreshToken: process.env.EMAIL_REFRESH_TOKEN,
        },
      });
      return transport.sendMail(config);
    } catch (error) {
      this._logger.error(error, error.stack);
      throw new InternalServerErrorException(error);
    }
  }
}
