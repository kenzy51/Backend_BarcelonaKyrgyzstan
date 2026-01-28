import { Injectable } from '@nestjs/common';
import { AdminJalgroupApplicationsRepository } from '@modules/admin/jalgroup-application/repositories';
import {
  ListJalgroupApplicationsResponseDto,
  StatusJalgroupApplicationsDto,
} from '@modules/admin/jalgroup-application/dto/admin.jalgroup-application.dto';
import { JalgroupApplicationEntity } from '@src/entities';
import { JalgroupApplicationsStatuses } from '@shared/enums';

@Injectable()
export class AdminJalgroupApplicationsService {
  constructor(
    private readonly _adminJalgroupApplicationsRepository: AdminJalgroupApplicationsRepository,
  ) {}

  async listJalgroupApplications(
    status: JalgroupApplicationsStatuses = JalgroupApplicationsStatuses.active,
    skip: number = 0,
    take: number = 10,
  ): Promise<ListJalgroupApplicationsResponseDto> {
    return this._adminJalgroupApplicationsRepository.listJalgroupApplication(
      skip,
      take,
      status,
    );
  }

  async completeJalgroupApplications(
    completeJalgroupApplicationsDto: StatusJalgroupApplicationsDto,
  ): Promise<JalgroupApplicationEntity[]> {
    const { ids } = completeJalgroupApplicationsDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminJalgroupApplicationsRepository.completeJalgroupApplication(
          id,
        );
      }),
    );
  }

  async activeJalgroupApplications(
    activeJalgroupApplicationsDto: StatusJalgroupApplicationsDto,
  ): Promise<JalgroupApplicationEntity[]> {
    const { ids } = activeJalgroupApplicationsDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminJalgroupApplicationsRepository.activeJalgroupApplication(
          id,
        );
      }),
    );
  }

  async deleteJalgroupApplications(
    deleteJalgroupApplicationsDto: StatusJalgroupApplicationsDto,
  ): Promise<JalgroupApplicationEntity[]> {
    const { ids } = deleteJalgroupApplicationsDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminJalgroupApplicationsRepository.deleteJalgroupApplication(
          id,
        );
      }),
    );
  }

  async hardDeleteJalgroupApplications(id: number): Promise<void> {
    return await this._adminJalgroupApplicationsRepository.hardDeleteJalgroupApplication(
      id,
    );
  }
}
