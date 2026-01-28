import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ProjectEntity } from '@src/entities';
import { ListProjectsResponseDto } from '@src/modules/project/dto';
import { ProjectStatuses } from '@shared/enums';

@Injectable()
export class ProjectsRepository {
  constructor(
    @InjectRepository(ProjectEntity)
    private readonly _projectRepository: Repository<ProjectEntity>,
  ) {}

  async listProject(
    skip: number,
    take: number,
  ): Promise<ListProjectsResponseDto> {
    const [projects, amount] = await this._projectRepository.findAndCount({
      skip,
      take,
      where: { status: ProjectStatuses.active },
    });
    return {
      amount,
      items: projects,
    };
  }

  async findById(id: number) {
    return this._projectRepository.findOneBy({ id });
  }
}
