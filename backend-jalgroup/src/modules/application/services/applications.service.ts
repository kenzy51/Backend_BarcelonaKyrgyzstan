import { Injectable } from '@nestjs/common';
import { ApplicationsRepository } from '@modules/application/repositories';
import { CreateApplicationsDto } from '@modules/application/dto/application.dto';
import { ApplicationEntity } from '@src/entities';
import { MailService } from '@modules/core/mail/mail.service';
import process from 'process';
import fs from 'fs';
import * as ejs from 'ejs';

@Injectable()
export class ApplicationsService {
  constructor(
    private readonly _applicationsRepository: ApplicationsRepository,
    private readonly _mailService: MailService,
  ) {}

  async createApplications(
    dto: CreateApplicationsDto,
  ): Promise<ApplicationEntity> {
    const data = {
      academy: dto.application_type,
      email: dto.email,
      phone: dto.phone,
      username: dto.username,
    };

    const htmlTemplate = fs.readFileSync('./templates/application.ejs', 'utf8');
    const renderedHtml = ejs.render(htmlTemplate, { data });
    const mailOptions = {
      from: `Barca Academy <${process.env.EMAIL_USERNAME}>`,
      to: process.env.SALES_EMAIL,
      subject: `Новая заявка на лагерь: ${dto.application_type}`,
      html: renderedHtml,
    };
    await this._mailService.sendMail(mailOptions);
    return this._applicationsRepository.createApplication(dto);
  }
}
