import { Injectable } from '@nestjs/common';
import { MailerOptionsFactory } from '@nestjs-modules/mailer';
import { ConfigService } from '@nestjs/config';
import { EjsAdapter } from '@nestjs-modules/mailer/dist/adapters/ejs.adapter';

export const CONFIRM_USER_THEME =
  '[KAITEN]: Подтверждение регистрации в "Kaiten"';

@Injectable()
export class MailConfigService implements MailerOptionsFactory {
  constructor(private readonly configService: ConfigService) {}

  createMailerOptions() {
    return {
      transport: {
        service: 'gmail',
        host: this.configService.get<string>('EMAIL_HOST'),
        tls: {
          rejectUnauthorized: false,
        },
        port: this.configService.get<number>('EMAIL_PORT'),
        secure: this.configService.get<boolean>('EMAIL_SECURE'),
        auth: {
          user: this.configService.get<string>('EMAIL_USERNAME'),
          pass: this.configService.get<string>('EMAIL_PASSWORD'),
        },
      },
      defaults: {
        from: this.configService.get<string>('EMAIL_FROM'),
      },
      template: {
        dir: __dirname + '../../../../../core/mail/templates',
        adapter: new EjsAdapter(),
        options: {
          strict: true,
        },
      },
    };
  }
}
