import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MailerOptionsFactory } from '@nestjs-modules/mailer';
import { EjsAdapter } from '@nestjs-modules/mailer/dist/adapters/ejs.adapter';

@Injectable()
export class MailConfigService implements MailerOptionsFactory {
  constructor(private readonly configService: ConfigService) {}

  public createMailerOptions() {
    return {
      transport: {
        service: 'gmail',
        host: this.configService.get<string>('EMAIL_HOST'),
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
        dir: __dirname + '../templates',
        adapter: new EjsAdapter(),
        options: {
          strict: true,
        },
      },
    };
  }
}
