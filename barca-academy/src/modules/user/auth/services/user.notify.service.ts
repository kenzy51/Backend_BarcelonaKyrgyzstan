import { ISendMailOptions } from '@nestjs-modules/mailer';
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

@Injectable()
export class UserNotifyService {
  private readonly _logger = new Logger(UserNotifyService.name);
  constructor(private readonly mailService: MailService) {}

  async sendVerificationCodeMail(data: VerifyEmailNotifyDto) {
    try {
      const mailOptions: ISendMailOptions = {
        from: `Kaiten <${process.env.EMAIL_USERNAME}>`,
        to: data.email,
        subject: `Ваш код верификации: ...`,
        text: `Ваш код верификации: ${data.code}`,
        html: `<h1>Ваш код верификации: ${data.code}</h1> `,
      };
      return this.mailService.sendMail(mailOptions);
    } catch (error) {
      this._logger.error(error, error.stack);
      throw new InternalServerErrorException(error);
    }
  }

  async sendResetPasswordLink(data: ResetPasswordNotifyDto) {
    try {
      const mailOptions: ISendMailOptions = {
        from: `Kaiten <${process.env.EMAIL_USERNAME}>`,
        to: data.email,
        subject: `Ссылка для восстановления пароля: ...`,
        text: `Чтобы восстановить пароль кликните по ссылке: ${data.link}`,
        html: `<h2>Чтобы восстановить пароль кликните по ссылке: ${data.link}</h2> `,
      };
      return this.mailService.sendMail(mailOptions);
    } catch (error) {
      this._logger.error(error, error.stack);
      throw new InternalServerErrorException(error);
    }
  }
}
