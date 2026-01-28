import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { VacancyReplyEntity } from '@src/entities';
import { ListVacancyRepliesResponseDto } from '@src/modules/admin/vacancy-reply/dto/admin.vacancy-reply.dto';
import { VacancyReplyStatuses, VacancyTypes } from '@shared/enums';

@Injectable()
export class AdminVacancyRepliesRepository {
  constructor(
    @InjectRepository(VacancyReplyEntity)
    private readonly _vacancyReplyRepository: Repository<VacancyReplyEntity>,
  ) {}

  async listVacancyReply(
    skip: number,
    take: number,
    status?: VacancyReplyStatuses,
    vacancy_reply_type?: VacancyTypes,
  ): Promise<ListVacancyRepliesResponseDto> {
    const [vacancyReply, amount] =
      await this._vacancyReplyRepository.findAndCount({
        skip,
        take,
        where: {
          status,
          vacancy_reply_type,
        },
        order: { createdAt: 'DESC' },
      });
    return {
      amount,
      items: vacancyReply,
    };
  }

  async findById(id: number): Promise<VacancyReplyEntity> {
    return this._vacancyReplyRepository.findOneBy({ id: id });
  }

  async hardDeleteVacancyReply(id: number): Promise<void> {
    await this._vacancyReplyRepository.delete(id);
  }

  async activeVacancyReply(id: number): Promise<VacancyReplyEntity> {
    await this._vacancyReplyRepository.update(id, {
      status: VacancyReplyStatuses.review,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async rejectVacancyReply(id: number): Promise<VacancyReplyEntity> {
    await this._vacancyReplyRepository.update(id, {
      status: VacancyReplyStatuses.rejected,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async acceptVacancyReply(id: number): Promise<VacancyReplyEntity> {
    await this._vacancyReplyRepository.update(id, {
      status: VacancyReplyStatuses.accepted,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }
}
