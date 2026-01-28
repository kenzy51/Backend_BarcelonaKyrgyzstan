import { Injectable } from '@nestjs/common';
import { AdminApplicationsRepository } from '@modules/admin/application/repositories';
import {
  ListApplicationsResponseDto,
  StatusApplicationsDto,
} from '@modules/admin/application/dto/admin.application.dto';
import { ApplicationEntity } from '@src/entities';
import { ApplicationsStatuses, ApplicationTypes } from '@shared/enums';

@Injectable()
export class AdminApplicationsService {
  constructor(
    private readonly _adminApplicationsRepository: AdminApplicationsRepository,
  ) {}

  async listApplications(
    status: ApplicationsStatuses = ApplicationsStatuses.active,
    type: ApplicationTypes = ApplicationTypes.bishkek,
    skip: number = 0,
    take: number = 10,
  ): Promise<ListApplicationsResponseDto> {
    return this._adminApplicationsRepository.listApplication(
      skip,
      take,
      status,
      type,
    );
  }

  async completeApplications(
    completeApplicationsDto: StatusApplicationsDto,
  ): Promise<ApplicationEntity[]> {
    const { ids } = completeApplicationsDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminApplicationsRepository.completeApplication(id);
      }),
    );
  }

  async activeApplications(
    activeApplicationsDto: StatusApplicationsDto,
  ): Promise<ApplicationEntity[]> {
    const { ids } = activeApplicationsDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminApplicationsRepository.activeApplication(id);
      }),
    );
  }

  async deleteApplications(
    deleteApplicationsDto: StatusApplicationsDto,
  ): Promise<ApplicationEntity[]> {
    const { ids } = deleteApplicationsDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminApplicationsRepository.deleteApplication(id);
      }),
    );
  }

  async hardDeleteApplications(id: number): Promise<void> {
    return await this._adminApplicationsRepository.hardDeleteApplication(id);
  }
}
