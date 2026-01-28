import { ConflictException, HttpException, Injectable } from '@nestjs/common';
import { Between, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { VacancyEntity, VacancyReplyEntity } from '@src/entities';
import { CreateVacancyRepliesDto } from '@src/modules/vacancy-reply/dto/vacancy-reply.dto';
import { omit } from 'lodash';
import { VacancyReplyStatuses } from '@shared/enums';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class VacancyRepliesRepository {
  constructor(
    @InjectRepository(VacancyReplyEntity)
    private readonly _vacancyReplyRepository: Repository<VacancyReplyEntity>,
  ) {}

  async createVacancyReply(
    dto: CreateVacancyRepliesDto,
    vacancy: VacancyEntity,
  ): Promise<VacancyReplyEntity> {
    const vacancyReply = omit(dto, ['vacancyId']);
    return this._vacancyReplyRepository.save({
      ...vacancyReply,
      vacancy,
      status: VacancyReplyStatuses.review,
      vacancy_reply_type: vacancy.vacancy_type,
    });
  }

  async isLastVacancyReplyOlderThanHalfMinute(email: string): Promise<void> {
    const application = await this._vacancyReplyRepository.findOne({
      where: { email },
      order: { createdAt: 'DESC' },
    });
    if (!application) return;
    const HALF_MINUTE = 30000;
    const timeSinceLastRefresh =
      Date.now() - application.createdAt?.getTime() ?? 0;
    if (timeSinceLastRefresh < HALF_MINUTE) {
      const time = Math.round((HALF_MINUTE - timeSinceLastRefresh) / 1000);
      throw new HttpException(
        { name: errorNameEnum.MANY_APPLICATION_REQUESTS, info: time },
        429,
      );
    }
  }

  async findFiveVacancyReplies(email: string): Promise<void> {
    const ONE_DAY_BEFORE = new Date().getTime() - 86400000;
    const CURRENT_DAY = new Date().getTime();
    const applications = await this._vacancyReplyRepository.find({
      where: {
        email,
        createdAt: Between(new Date(ONE_DAY_BEFORE), new Date(CURRENT_DAY)),
      },
      order: { createdAt: 'DESC' },
    });
    if (applications.length >= 5)
      throw new ConflictException(
        errorNameEnum.MORE_THAN_5_APPLICATIONS_PER_DAY,
      );
  }
}
