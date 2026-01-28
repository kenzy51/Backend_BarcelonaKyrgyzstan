import { Injectable } from '@nestjs/common';
import { AdminExperienceMainpagesRepository } from '@modules/admin/experience-mainpage/repositories';
import {
  CreateExperienceMainpagesDto,
  ListExperienceMainpagesResponseDto,
  UpdateExperienceMainpagesDto,
} from '@modules/admin/experience-mainpage/dto/admin.experience-mainpage.dto';
import { ExperienceMainpageEntity } from '@src/entities';

@Injectable()
export class AdminExperienceMainpagesService {
  constructor(
    private readonly _adminExperienceMainpagesRepository: AdminExperienceMainpagesRepository,
  ) {}

  async createExperienceMainpages(
    createExperienceMainpagesDto: CreateExperienceMainpagesDto,
  ): Promise<ExperienceMainpageEntity> {
    return this._adminExperienceMainpagesRepository.saveExperienceMainpage(
      createExperienceMainpagesDto,
    );
  }

  async updateExperienceMainpages(
    updateExperienceMainpagesDto: UpdateExperienceMainpagesDto,
    id: number,
  ): Promise<ExperienceMainpageEntity> {
    return await this._adminExperienceMainpagesRepository.updateExperienceMainpage(
      id,
      updateExperienceMainpagesDto,
    );
  }

  async listExperienceMainpages(
    skip: number = 0,
    take: number = 10,
  ): Promise<ListExperienceMainpagesResponseDto> {
    return this._adminExperienceMainpagesRepository.listExperienceMainpage(
      skip,
      take,
    );
  }

  async hardDeleteExperienceMainpage(id: string): Promise<void> {
    return await this._adminExperienceMainpagesRepository.hardDeleteExperienceMainpage(
      Number(id),
    );
  }
}
