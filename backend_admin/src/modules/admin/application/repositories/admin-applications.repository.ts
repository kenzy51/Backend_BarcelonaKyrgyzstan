import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ApplicationEntity } from '@src/entities';
import { ListApplicationsResponseDto } from '@src/modules/admin/application/dto/admin.application.dto';
import { ApplicationsStatuses, ApplicationTypes } from '@shared/enums';

@Injectable()
export class AdminApplicationsRepository {
  constructor(
    @InjectRepository(ApplicationEntity)
    private readonly _applicationRepository: Repository<ApplicationEntity>,
  ) {}

  async listApplication(
    skip: number,
    take: number,
    status: ApplicationsStatuses,
    application_type: ApplicationTypes,
  ): Promise<ListApplicationsResponseDto> {
    const [application, amount] =
      await this._applicationRepository.findAndCount({
        skip,
        take,
        where: { status, application_type },
        order: { createdAt: 'DESC' },
      });
    return {
      amount,
      items: application,
    };
  }

  async findById(id: number): Promise<ApplicationEntity> {
    return this._applicationRepository.findOneBy({ id });
  }

  async completeApplication(id: number): Promise<ApplicationEntity> {
    await this._applicationRepository.update(id, {
      status: ApplicationsStatuses.completed,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async activeApplication(id: number): Promise<ApplicationEntity> {
    await this._applicationRepository.update(id, {
      status: ApplicationsStatuses.active,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async deleteApplication(id: number): Promise<ApplicationEntity> {
    await this._applicationRepository.update(id, {
      status: ApplicationsStatuses.deleted,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async hardDeleteApplication(id: number): Promise<void> {
    await this._applicationRepository.delete(id);
  }
}
