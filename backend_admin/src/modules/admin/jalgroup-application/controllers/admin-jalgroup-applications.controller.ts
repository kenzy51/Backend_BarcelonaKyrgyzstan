import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Query,
} from '@nestjs/common';
import { AdminJalgroupApplicationsService } from '@modules/admin/jalgroup-application/services';
import {
  ApiAdminJalgroupApplications,
  ApiDeleteHardJalgroupApplicationsDecorator,
  ApiDeleteJalgroupApplicationsDecorator,
  ApiGetJalgroupApplicationsIdDecorator,
  ApiGetListJalgroupApplicationsDecorator,
  ApiPatchActiveJalgroupApplicationsDecorator,
  ApiPatchCompleteJalgroupApplicationsDecorator,
} from '@modules/admin/jalgroup-application/decorators';
import {
  JalgroupApplicationsQuery,
  ListJalgroupApplicationsResponseDto,
  StatusJalgroupApplicationsDto,
} from '@modules/admin/jalgroup-application/dto';
import { JalgroupApplicationEntity } from '@src/entities';

@Controller('admin/jalgroup-applications')
@ApiAdminJalgroupApplications()
export class AdminJalgroupApplicationsController {
  constructor(
    private readonly _jalgroupApplicationService: AdminJalgroupApplicationsService,
  ) {}

  @ApiGetListJalgroupApplicationsDecorator()
  @Get()
  async listJalgroupApplications(
    @Query() query: JalgroupApplicationsQuery,
  ): Promise<ListJalgroupApplicationsResponseDto> {
    return this._jalgroupApplicationService.listJalgroupApplications(
      query.status,
      query.skip,
      query.limit,
    );
  }

  @ApiGetJalgroupApplicationsIdDecorator()
  @Get(':id')
  async findJalgroupApplicationsById(): Promise<void> {}

  @ApiPatchCompleteJalgroupApplicationsDecorator()
  @Patch('/complete')
  async completeJalgroupApplications(
    @Body() completeJalgroupApplicationsDto: StatusJalgroupApplicationsDto,
  ): Promise<JalgroupApplicationEntity[]> {
    return this._jalgroupApplicationService.completeJalgroupApplications(
      completeJalgroupApplicationsDto,
    );
  }

  @ApiPatchActiveJalgroupApplicationsDecorator()
  @Patch('/active')
  async activeJalgroupApplications(
    @Body() activeJalgroupApplicationsDto: StatusJalgroupApplicationsDto,
  ): Promise<JalgroupApplicationEntity[]> {
    return this._jalgroupApplicationService.activeJalgroupApplications(
      activeJalgroupApplicationsDto,
    );
  }

  @ApiDeleteJalgroupApplicationsDecorator()
  @Patch('/delete')
  async deleteJalgroupApplications(
    @Body() deleteJalgroupApplicationsDto: StatusJalgroupApplicationsDto,
  ): Promise<JalgroupApplicationEntity[]> {
    return this._jalgroupApplicationService.deleteJalgroupApplications(
      deleteJalgroupApplicationsDto,
    );
  }

  @ApiDeleteHardJalgroupApplicationsDecorator()
  @Delete('/delete/:id')
  async hardDeleteJalgroupApplications(@Param('id') id: number): Promise<void> {
    return this._jalgroupApplicationService.hardDeleteJalgroupApplications(id);
  }
}
