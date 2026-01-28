import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import {
  ApiAdminProjects,
  ApiDeleteHardProjectsDecorator,
  ApiDeleteProjectsDecorator,
  ApiGetListProjectsDecorator,
  ApiGetProjectsIdDecorator,
  ApiPatchActiveProjectsDecorator,
  ApiPatchArchiveProjectsDecorator,
  ApiPostCreateProjectsDecorator,
  ApiPutUpdateProjectsDecorator,
} from '@src/modules/admin/project/decorators';
import { AdminProjectsService } from '@src/modules/admin/project/services';
import {
  CreateProjectsDto,
  ListProjectsResponseDto,
  StatusProjectsDto,
  ProjectsQuery,
  UpdateProjectsDto,
} from '@src/modules/admin/project/dto/admin.project.dto';
import { ProjectEntity } from '@src/entities';

@Controller('admin/projects')
@ApiAdminProjects()
export class AdminProjectsController {
  constructor(private readonly _projectService: AdminProjectsService) {}

  @ApiPostCreateProjectsDecorator()
  @Post()
  async createProjects(
    @Body() createProjectsDto: CreateProjectsDto,
  ): Promise<ProjectEntity> {
    return this._projectService.createProjects(createProjectsDto);
  }

  @ApiPutUpdateProjectsDecorator()
  @Put(':id')
  async updateProjects(
    @Body() updateProjectsDto: UpdateProjectsDto,
    @Param('id') id: number,
  ): Promise<ProjectEntity> {
    return this._projectService.updateProjects(updateProjectsDto, id);
  }

  @ApiGetListProjectsDecorator()
  @Get()
  async listProjects(
    @Query() query: ProjectsQuery,
  ): Promise<ListProjectsResponseDto> {
    return this._projectService.listProjects(
      query.type,
      query.status,
      query.skip,
      query.limit,
    );
  }

  @ApiGetProjectsIdDecorator()
  @Get(':id')
  async findProjectsById(): Promise<void> {}

  @ApiPatchArchiveProjectsDecorator()
  @Patch('/archive')
  async archiveProjects(
    @Body() archiveProjectsDto: StatusProjectsDto,
  ): Promise<ProjectEntity[]> {
    return this._projectService.archiveProjects(archiveProjectsDto);
  }

  @ApiPatchActiveProjectsDecorator()
  @Patch('/active')
  async activeProjects(
    @Body() activeProjectsDto: StatusProjectsDto,
  ): Promise<ProjectEntity[]> {
    return this._projectService.activeProjects(activeProjectsDto);
  }

  @ApiDeleteProjectsDecorator()
  @Patch('/delete')
  async deleteProjects(
    @Body() deleteProjectsDto: StatusProjectsDto,
  ): Promise<ProjectEntity[]> {
    return this._projectService.deleteProjects(deleteProjectsDto);
  }

  @ApiDeleteHardProjectsDecorator()
  @Delete('/delete/:id')
  async hardDeleteProjects(@Param('id') id: number): Promise<void> {
    return this._projectService.hardDeleteProjects(id);
  }
}
