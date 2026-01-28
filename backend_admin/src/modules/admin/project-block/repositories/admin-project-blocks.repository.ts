import { ProjectBlockEntity, ProjectEntity } from '@src/entities';
import {
  CreateProjectBlocksDto,
  ListProjectBlocksResponseDto,
  UpdateProjectBlocksDto,
} from '@modules/admin/project-block/dto';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProjectBlockNames } from '@shared/enums';
import { omitValue } from '@shared/utils';

@Injectable()
export class AdminProjectBlocksRepository {
  constructor(
    @InjectRepository(ProjectBlockEntity)
    private readonly _projectBlockRepository: Repository<ProjectBlockEntity>,
  ) {}

  async saveProjectBlock(
    createProjectBlocksDto: CreateProjectBlocksDto,
    project: ProjectEntity,
  ): Promise<ProjectBlockEntity> {
    const projectBlock = await omitValue(createProjectBlocksDto, ['projectId']);
    return this._projectBlockRepository.save({
      ...projectBlock,
      project,
    });
  }

  async updateProjectBlock(
    id: number,
    updateProductDto: UpdateProjectBlocksDto,
    projectObj: {
      project?: ProjectEntity;
    },
  ): Promise<ProjectBlockEntity> {
    const project = await omitValue(updateProductDto, ['projectId']);
    const data = {
      ...project,
      updatedAt: new Date(),
      project: projectObj.project,
    };
    await this._projectBlockRepository.update(id, {
      ...data,
    });
    return this.findById(id);
  }

  async listProjectBlock(
    skip: number,
    take: number,
  ): Promise<ListProjectBlocksResponseDto> {
    const [projectBlock, amount] =
      await this._projectBlockRepository.findAndCount({
        skip,
        take,
        order: { createdAt: 'DESC' },
      });
    return {
      amount,
      items: projectBlock,
    };
  }

  async findById(id: number): Promise<ProjectBlockEntity> {
    return this._projectBlockRepository.findOneBy({ id });
  }

  async hardDeleteProjectBlock(id: number): Promise<void> {
    await this._projectBlockRepository.delete(id);
  }

  async findByName(block_name: ProjectBlockNames): Promise<ProjectBlockEntity> {
    return this._projectBlockRepository.findOneBy({ block_name });
  }
}
