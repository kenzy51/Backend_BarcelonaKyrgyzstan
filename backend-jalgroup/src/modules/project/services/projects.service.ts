import { Injectable } from '@nestjs/common';
import { ProjectsRepository } from '@modules/project/repositories';
import { ListProjectsResponseDto } from '@modules/project/dto/project.dto';

@Injectable()
export class ProjectsService {
  constructor(private readonly _ProjectsRepository: ProjectsRepository) {}

  async listProjects(skip = 0, take = 10): Promise<ListProjectsResponseDto> {
    return this._ProjectsRepository.listProject(skip, take);
  }
}
