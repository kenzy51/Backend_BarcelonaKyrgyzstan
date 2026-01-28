import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { EjsAdapter } from '../adapter/ejs.adapter';

@Injectable()
export class MailConfigService {
  constructor(private readonly configService: ConfigService) {}

  public getTransportOAuth2() {
    return this.createMailerOptions('OAuth2');
  }

  public getTransportGmail() {
    return this.createMailerOptions('gmail');
  }

  createMailerOptions(type?: string) {
    if (type === 'gmail') {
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
    } else if (type === 'OAuth2') {
      return {
        service: 'gmail',
        auth: {
          type,
          user: process.env.EMAIL_USERNAME,
          clientId: process.env.GOOGLE_APP_ID,
          clientSecret: process.env.GOOGLE_APP_SECRET,
          refreshToken: process.env.EMAIL_REFRESH_TOKEN,
        },
      };
    }
  }
}
