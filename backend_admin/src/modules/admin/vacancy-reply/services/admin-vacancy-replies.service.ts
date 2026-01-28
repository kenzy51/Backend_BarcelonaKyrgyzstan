import { Injectable, NotFoundException } from '@nestjs/common';
import { AdminVacancyRepliesRepository } from '@modules/admin/vacancy-reply/repositories';
import { ListVacancyRepliesResponseDto } from '@modules/admin/vacancy-reply/dto/admin.vacancy-reply.dto';
import { StatusVacancyRepliesDto } from '@modules/admin/vacancy-reply/dto';
import { VacancyReplyEntity } from '@src/entities';
import { MailService } from '@modules/core/mail/mail.service';
import { AdminVacanciesRepository } from '@modules/admin/vacancy/repositories';
import * as ejs from 'ejs';
import * as fs from 'fs';
import { VacancyReplyStatuses, VacancyTypes } from '@shared/enums';

@Injectable()
export class AdminVacancyRepliesService {
  constructor(
    private readonly _adminVacancyRepliesRepository: AdminVacancyRepliesRepository,
    private readonly _adminVacanciesRepository: AdminVacanciesRepository,
    private readonly _mailService: MailService,
  ) {}

  async listVacancyReplies(
    skip: number = 0,
    take: number = 10,
    status?: VacancyReplyStatuses,
    vacancy_reply_type?: VacancyTypes,
  ): Promise<ListVacancyRepliesResponseDto> {
    return this._adminVacancyRepliesRepository.listVacancyReply(
      skip,
      take,
      status,
      vacancy_reply_type,
    );
  }

  async hardDeleteVacancyReplies(id: number): Promise<void> {
    return await this._adminVacancyRepliesRepository.hardDeleteVacancyReply(id);
  }

  async activeVacancyReplies(
    activeVacancyRepliesDto: StatusVacancyRepliesDto,
  ): Promise<VacancyReplyEntity[]> {
    const { ids } = activeVacancyRepliesDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminVacancyRepliesRepository.activeVacancyReply(id);
      }),
    );
  }

  async rejectVacancyReplies(
    rejectVacancyRepliesDto: StatusVacancyRepliesDto,
  ): Promise<VacancyReplyEntity[]> {
    const { ids } = rejectVacancyRepliesDto;
    return await Promise.all(
      ids.map(async (id) => {
        await this._sendRejectLetter(id);
        return await this._adminVacancyRepliesRepository.rejectVacancyReply(id);
      }),
    );
  }

  async acceptVacancyReplies(
    acceptVacancyRepliesDto: StatusVacancyRepliesDto,
  ): Promise<VacancyReplyEntity[]> {
    const { ids } = acceptVacancyRepliesDto;
    return await Promise.all(
      ids.map(async (id) => {
        await this._sendAcceptLetter(id);
        return await this._adminVacancyRepliesRepository.acceptVacancyReply(id);
      }),
    );
  }

  private async _sendAcceptLetter(id: number) {
    const reply = await this._adminVacancyRepliesRepository.findById(id);
    const vacancy = await this._adminVacanciesRepository.findById(
      reply.vacancy.id,
    );
    if (!vacancy) throw new NotFoundException('Vacancy Не найден');

    const data = {
      title: 'Ваша заявка одобрена!',
      desc: `Здравствуйте! Спасибо за интерес к вакансии. Пожалуйста, прикрепите в ответе на это сообщение действующий номер, наш менеджер свяжется с Вами в ближайшее время. \n      \nС уважением, менеджер JalGroup Asia`,
    };

    const htmlTemplate =
      vacancy.vacancy_type === VacancyTypes.jalgroup
        ? fs.readFileSync('./templates/reject.ejs', 'utf8')
        : fs.readFileSync('./templates/reject-experience.ejs', 'utf8');
    const renderedHtml = ejs.render(htmlTemplate, { data });

    const mailOptions = {
      from: `Отклик на вакансию "${vacancy.title.ru}"`,
      to: reply.email,
      subject: `Отклик на вакансию "${vacancy.title.ru}"`,
      html: renderedHtml,
    };
    await this._mailService.sendMail(mailOptions);
  }

  private async _sendRejectLetter(id: number) {
    const reply = await this._adminVacancyRepliesRepository.findById(id);
    const vacancy = await this._adminVacanciesRepository.findById(
      reply.vacancy.id,
    );
    if (!vacancy) throw new NotFoundException('Vacancy Не найден');

    const data = {
      title: 'Отказ',
      desc: 'Здравствуйте! Большое спасибо за интерес, проявленный к вакансии. К сожалению, в настоящий момент мы не готовы пригласить Вас на дальнейшее интервью по этой вакансии. Мы внимательно ознакомились с Вашим резюме и, возможно, вернемся к Вашей кандидатуре, когда у нас возникнет такая потребность.\n      \nС уважением, менеджер JalGroup Asia',
    };

    const htmlTemplate =
      vacancy.vacancy_type === VacancyTypes.barca_experience
        ? fs.readFileSync('./templates/reject-experience.ejs', 'utf8')
        : fs.readFileSync('./templates/reject.ejs', 'utf8');
    const renderedHtml = ejs.render(htmlTemplate, { data });

    const mailOptions = {
      from: `Отклик на вакансию "${vacancy.title.ru}"`,
      to: reply.email,
      subject: `Отклик на вакансию "${vacancy.title.ru}"`,
      html: renderedHtml,
    };
    await this._mailService.sendMail(mailOptions);
  }
}
