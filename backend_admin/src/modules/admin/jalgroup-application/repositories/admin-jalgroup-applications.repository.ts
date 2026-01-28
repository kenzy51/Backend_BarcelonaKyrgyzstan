import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { JalgroupApplicationEntity } from '@src/entities';
import { ListJalgroupApplicationsResponseDto } from '@src/modules/admin/jalgroup-application/dto/admin.jalgroup-application.dto';
import { JalgroupApplicationsStatuses } from '@shared/enums';

@Injectable()
export class AdminJalgroupApplicationsRepository {
  constructor(
    @InjectRepository(JalgroupApplicationEntity)
    private readonly _jalgroupApplicationRepository: Repository<JalgroupApplicationEntity>,
  ) {}

  async listJalgroupApplication(
    skip: number,
    take: number,
    status: JalgroupApplicationsStatuses,
  ): Promise<ListJalgroupApplicationsResponseDto> {
    const [application, amount] =
      await this._jalgroupApplicationRepository.findAndCount({
        skip,
        take,
        where: { status },
        order: { createdAt: 'DESC' },
      });
    return {
      amount,
      items: application,
    };
  }

  async findById(id: number): Promise<JalgroupApplicationEntity> {
    return this._jalgroupApplicationRepository.findOneBy({ id });
  }

  async completeJalgroupApplication(
    id: number,
  ): Promise<JalgroupApplicationEntity> {
    await this._jalgroupApplicationRepository.update(id, {
      status: JalgroupApplicationsStatuses.completed,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async activeJalgroupApplication(
    id: number,
  ): Promise<JalgroupApplicationEntity> {
    await this._jalgroupApplicationRepository.update(id, {
      status: JalgroupApplicationsStatuses.active,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async deleteJalgroupApplication(
    id: number,
  ): Promise<JalgroupApplicationEntity> {
    await this._jalgroupApplicationRepository.update(id, {
      status: JalgroupApplicationsStatuses.deleted,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async hardDeleteJalgroupApplication(id: number): Promise<void> {
    await this._jalgroupApplicationRepository.delete(id);
  }
}
