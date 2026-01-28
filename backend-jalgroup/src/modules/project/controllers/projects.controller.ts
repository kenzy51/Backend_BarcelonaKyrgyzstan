import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiProjects,
  ApiGetListProjectsDecorator,
  ApiGetProjectsIdDecorator,
} from '@modules//project/decorators';
import { ProjectsService } from '@modules/project/services';
import { ListProjectsResponseDto, ProjectsQuery } from '@modules/project/dto';

@Controller('/projects')
@ApiProjects()
export class ProjectsController {
  constructor(private readonly _projectService: ProjectsService) {}

  @ApiGetListProjectsDecorator()
  @Get()
  async listProjects(
    @Query() query: ProjectsQuery,
  ): Promise<ListProjectsResponseDto> {
    return this._projectService.listProjects(query.skip, query.limit);
  }

  @ApiGetProjectsIdDecorator()
  @Get(':id')
  async findProjectsById(): Promise<void> {
    return;
  }
}
