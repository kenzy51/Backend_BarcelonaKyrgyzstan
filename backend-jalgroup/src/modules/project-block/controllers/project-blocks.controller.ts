import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiProjectBlocks,
  ApiGetListProjectBlocksDecorator,
  ApiGetProjectBlocksIdDecorator,
} from '@modules//project-block/decorators';
import { ProjectBlocksService } from '@modules/project-block/services';
import {
  ListProjectBlocksResponseDto,
  ProjectBlocksQuery,
} from '@modules/project-block/dto';
@Controller('/project-blocks')
@ApiProjectBlocks()
export class ProjectBlocksController {
  constructor(private readonly _projectService: ProjectBlocksService) {}

  @ApiGetListProjectBlocksDecorator()
  @Get()
  async listProjectBlocks(
    @Query() query: ProjectBlocksQuery,
  ): Promise<ListProjectBlocksResponseDto> {
    return this._projectService.listProjectBlocks(query.skip, query.limit);
  }

  @ApiGetProjectBlocksIdDecorator()
  @Get(':id')
  async findProjectBlocksById(): Promise<void> {
    return;
  }
}
