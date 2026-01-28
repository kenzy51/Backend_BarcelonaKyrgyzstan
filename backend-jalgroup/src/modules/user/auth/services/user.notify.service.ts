import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { MailService } from '@src/modules/core/mail/mail.service';
import {
  ResetPasswordNotifyDto,
  VerifyEmailNotifyDto,
} from '@src/modules/user/auth/dto/user.notify.dto';
import process from 'process';
import fs from 'fs';
import * as ejs from 'ejs';

@Injectable()
export class UserNotifyService {
  private readonly _logger = new Logger(UserNotifyService.name);
  constructor(private readonly mailService: MailService) {}

  async sendVerificationCodeMail(dto: VerifyEmailNotifyDto) {
    try {
      const data = {
        code: dto.code,
      };

      const htmlTemplate = fs.readFileSync(
        './templates/verification-code.ejs',
        'utf8',
      );

      const renderedHtml = ejs.render(htmlTemplate, { data });
      const mailOptions = {
        from: `Barca Academy <${process.env.EMAIL_USERNAME}>`,
        to: dto.email,
        subject: `Ваш код верификации: ...`,
        text: `Ваш код верификации: ${dto.code}`,
        html: renderedHtml,
      };
      return this.mailService.sendMail(mailOptions);
    } catch (error) {
      this._logger.error(error, error.stack);
      throw new InternalServerErrorException(error);
    }
  }

  async sendResetPasswordLink(dto: ResetPasswordNotifyDto) {
    try {
      const data = {
        link: dto.link,
      };

      const htmlTemplate = fs.readFileSync(
        './templates/reset-password.ejs',
        'utf8',
      );
      const renderedHtml = ejs.render(htmlTemplate, { data });
      const mailOptions = {
        from: `Barca Academy <${process.env.EMAIL_USERNAME}>`,
        to: dto.email,
        subject: `Восстановить пароль от учетной записи`,
        html: renderedHtml,
      };
      return this.mailService.sendMail(mailOptions);
    } catch (error) {
      this._logger.error(error, error.stack);
      throw new InternalServerErrorException(error);
    }
  }
}
