import { Injectable, NotFoundException } from '@nestjs/common';
import { VacancyRepliesRepository } from '@modules/vacancy-reply/repositories';
import { VacanciesRepository } from '@modules/vacancy/repositories';
import { CreateVacancyRepliesDto } from '@modules/vacancy-reply/dto/vacancy-reply.dto';
import { VacancyReplyEntity } from '@src/entities';
import { MailService } from '@modules/core/mail/mail.service';
import process from 'process';
import fs from 'fs';
import * as ejs from 'ejs';
import { VacancyTypes } from '@shared/enums';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class VacancyRepliesService {
  constructor(
    private readonly _vacancyRepliesRepository: VacancyRepliesRepository,
    private readonly _vacanciesRepository: VacanciesRepository,
    private readonly _mailService: MailService,
  ) {}

  async createVacancyReplies(
    dto: CreateVacancyRepliesDto,
  ): Promise<VacancyReplyEntity> {
    const vacancy: any = await this._vacanciesRepository.findById(
      dto.vacancyId,
    );
    console.log(vacancy);
    if (!vacancy) throw new NotFoundException(errorNameEnum.VACANCY_NOT_FOUND);
    const data = {
      vacancy_name: vacancy.title.ru,
      email: dto.email,
      name: dto.name,
      cv: dto.cv,
      cover_letter: dto.coverLetter || 'Не прикреплено',
    };

    let htmlTemplate = '';

    if (vacancy.vacancy_type === VacancyTypes.barca_experience) {
      htmlTemplate = fs.readFileSync('./templates/vacancy-reply.ejs', 'utf8');
    } else {
      htmlTemplate = fs.readFileSync(
        './templates/jalgroup-vacancy-reply.ejs',
        'utf8',
      );
    }
    const renderedHtml = ejs.render(htmlTemplate, { data });
    const mailOptions = {
      from: `Отклик на вакансию ${vacancy.title.ru}`,
      to: process.env.SALES_EMAIL,
      subject: `Отклик на вакансию ${vacancy.title.ru}`,
      text: `Email: ${dto.email || 'Not provided'}, Резюме: ${
        dto.cv
      }, Сопроводительное письмо: ${dto.coverLetter || 'Not provided'}`,
      html: renderedHtml,
    };
    await this._mailService.sendMail(mailOptions);
    return this._vacancyRepliesRepository.createVacancyReply(dto, vacancy);
  }
}
