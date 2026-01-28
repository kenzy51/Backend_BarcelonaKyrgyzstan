import { Injectable } from '@nestjs/common';
import { JalgroupApplicationsRepository } from '@modules/jalgroup-application/repositories';
import { CreateJalgroupApplicationsDto } from '@modules/jalgroup-application/dto/jalgroup-application.dto';
import { JalgroupApplicationEntity } from '@src/entities';
import { MailService } from '@modules/core/mail/mail.service';
import process from 'process';
import * as ejs from 'ejs';
import * as fs from 'fs';

@Injectable()
export class JalgroupApplicationsService {
  constructor(
    private readonly _jalgroupApplicationsRepository: JalgroupApplicationsRepository,
    private readonly _mailService: MailService,
  ) {}

  async createJalgroupApplications(
    dto: CreateJalgroupApplicationsDto,
  ): Promise<JalgroupApplicationEntity> {
    const data = {
      title: 'Заявка от клиента Jalgroup!',
      email: dto.email,
      phone: dto.phone,
      name: dto.name,
      lastname: dto.lastname,
      text: dto.text,
    };

    const htmlTemplate = fs.readFileSync(
      './templates/jalgroup-application.ejs',
      'utf8',
    );
    const renderedHtml = ejs.render(htmlTemplate, { data });
    const mailOptions = {
      from: `Заявка для JalGroup`,
      to: process.env.SALES_EMAIL,
      subject: `Новая заявка для JalGroup`,
      html: renderedHtml,
    };
    await this._mailService.sendMail(mailOptions);
    return this._jalgroupApplicationsRepository.createJalgroupApplication(dto);
  }
}
