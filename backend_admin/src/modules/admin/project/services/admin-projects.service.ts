import { Injectable } from '@nestjs/common';
import { AdminProjectsRepository } from '@src/modules/admin/project/repositories';
import {
  CreateProjectsDto,
  ListProjectsResponseDto,
  StatusProjectsDto,
  UpdateProjectsDto,
} from '@src/modules/admin/project/dto/admin.project.dto';
import { ProjectEntity } from '@src/entities';
import { ProjectStatuses, ProjectTypes } from '@shared/enums';
import { MinioSevrice } from '@src/modules/core/minio/minio.service';
import { getFileName } from '@utils/file.utils';

@Injectable()
export class AdminProjectsService {
  constructor(
    private readonly _adminProjectsRepository: AdminProjectsRepository,
    private readonly _adminMinioService: MinioSevrice,
  ) {}

  async createProjects(
    createProjectsDto: CreateProjectsDto,
  ): Promise<ProjectEntity> {
    return this._adminProjectsRepository.saveProject(createProjectsDto);
  }

  async updateProjects(
    updateProjectsDto: UpdateProjectsDto,
    id: number,
  ): Promise<ProjectEntity> {
    return await this._adminProjectsRepository.updateProject(
      id,
      updateProjectsDto,
    );
  }

  async listProjects(
    type: ProjectTypes,
    status: ProjectStatuses,
    skip: number = 0,
    take: number = 10,
  ): Promise<ListProjectsResponseDto> {
    return this._adminProjectsRepository.listProject(skip, take, status, type);
  }

  async archiveProjects(
    archiveProjectsDto: StatusProjectsDto,
  ): Promise<ProjectEntity[]> {
    const { ids } = archiveProjectsDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminProjectsRepository.archiveProject(id);
      }),
    );
  }

  async activeProjects(
    activeProjectsDto: StatusProjectsDto,
  ): Promise<ProjectEntity[]> {
    const { ids } = activeProjectsDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminProjectsRepository.activeProject(id);
      }),
    );
  }

  async deleteProjects(
    deleteProjectsDto: StatusProjectsDto,
  ): Promise<ProjectEntity[]> {
    const { ids } = deleteProjectsDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminProjectsRepository.deleteProject(id);
      }),
    );
  }

  async hardDeleteProjects(id: number): Promise<void> {
    const project = await this._adminProjectsRepository.findById(Number(id));
    await this._adminProjectsRepository.hardDeleteProject(id);
    for (const item of project.images) {
      const file = getFileName(item);
      await this._adminMinioService.deleteFile({ file });
    }
  }
}
