import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import {
  ApiAdminProjectBlocks,
  ApiDeleteHardProjectBlocksDecorator,
  ApiGetListProjectBlocksDecorator,
  ApiGetProjectBlocksIdDecorator,
  ApiPostCreateProjectBlocksDecorator,
  ApiPutUpdateProjectBlocksDecorator,
} from '@modules/admin/project-block/decorators';
import { AdminProjectBlocksService } from '@modules/admin/project-block/services';
import {
  CreateProjectBlocksDto,
  ListProjectBlocksResponseDto,
  ProjectBlocksQuery,
  UpdateProjectBlocksDto,
} from '@modules/admin/project-block/dto';
import { ProjectBlockEntity } from '@src/entities';

@Controller('admin/project-blocks')
@ApiAdminProjectBlocks()
export class AdminProjectBlockController {
  constructor(
    private readonly _projectBlockService: AdminProjectBlocksService,
  ) {}

  @ApiPostCreateProjectBlocksDecorator()
  @Post()
  async createProjectBlocks(
    @Body() createProjectBlocksDto: CreateProjectBlocksDto,
  ): Promise<ProjectBlockEntity> {
    return this._projectBlockService.createProjectBlocks(
      createProjectBlocksDto,
    );
  }

  @ApiPutUpdateProjectBlocksDecorator()
  @Put(':id')
  async updateProjectBlocks(
    @Body() updateProjectBlocksDto: UpdateProjectBlocksDto,
    @Param('id') id: number,
  ): Promise<ProjectBlockEntity> {
    return this._projectBlockService.updateProjectBlocks(
      updateProjectBlocksDto,
      id,
    );
  }

  @ApiGetListProjectBlocksDecorator()
  @Get()
  async listProjectBlocks(
    @Query() query: ProjectBlocksQuery,
  ): Promise<ListProjectBlocksResponseDto> {
    return this._projectBlockService.listProjectBlocks(query.skip, query.limit);
  }

  @ApiGetProjectBlocksIdDecorator()
  @Get(':id')
  async findProjectBlocksById(): Promise<void> {}

  @ApiDeleteHardProjectBlocksDecorator()
  @Delete('/delete/:id')
  async hardDeleteProjectBlocks(@Param('id') id: number): Promise<void> {
    return this._projectBlockService.hardDeleteProjectBlocks(id);
  }
}
