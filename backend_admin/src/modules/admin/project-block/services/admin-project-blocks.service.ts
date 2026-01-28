import { AdminProjectBlocksRepository } from '@modules/admin/project-block/repositories';
import { Injectable, NotFoundException } from '@nestjs/common';
import {
  CreateProjectBlocksDto,
  ListProjectBlocksResponseDto,
  UpdateProjectBlocksDto,
} from '@modules/admin/project-block/dto';
import { ProjectBlockEntity } from '@src/entities';
import { AdminProjectsRepository } from '@modules/admin/project/repositories';

@Injectable()
export class AdminProjectBlocksService {
  constructor(
    private readonly _adminProjectBlocksRepository: AdminProjectBlocksRepository,
    private readonly _adminProjectsRepository: AdminProjectsRepository,
  ) {}

  async createProjectBlocks(
    createProductsDto: CreateProjectBlocksDto,
  ): Promise<ProjectBlockEntity> {
    const project = await this._adminProjectsRepository.findById(
      createProductsDto.projectId,
    );
    if (!project)
      throw new NotFoundException(
        `Project ${createProductsDto.projectId} doesn't Exists`,
      );
    return this._adminProjectBlocksRepository.saveProjectBlock(
      createProductsDto,
      project,
    );
  }

  async updateProjectBlocks(
    updateProductsDto: UpdateProjectBlocksDto,
    id: number,
  ): Promise<ProjectBlockEntity> {
    let project;
    const projectObj = {};
    if (updateProductsDto.projectId) {
      project = await this._adminProjectsRepository.findById(
        updateProductsDto.projectId,
      );
      if (!project)
        throw new NotFoundException(
          `Project ${updateProductsDto.projectId} doesn't Exists`,
        );
      Object.assign(projectObj, { project });
    }
    return await this._adminProjectBlocksRepository.updateProjectBlock(
      id,
      updateProductsDto,
      projectObj,
    );
  }

  async listProjectBlocks(
    skip: number = 0,
    take: number = 10,
  ): Promise<ListProjectBlocksResponseDto> {
    return this._adminProjectBlocksRepository.listProjectBlock(skip, take);
  }

  async hardDeleteProjectBlocks(id: number): Promise<void> {
    return await this._adminProjectBlocksRepository.hardDeleteProjectBlock(id);
  }
}
