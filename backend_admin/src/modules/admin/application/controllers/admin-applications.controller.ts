import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Query,
} from '@nestjs/common';
import {
  ApiAdminApplications,
  ApiDeleteHardApplicationsDecorator,
  ApiDeleteApplicationsDecorator,
  ApiGetListApplicationsDecorator,
  ApiGetApplicationsIdDecorator,
  ApiPatchActiveApplicationsDecorator,
  ApiPatchCompleteApplicationsDecorator,
} from '@modules/admin/application/decorators';
import { AdminApplicationsService } from '@modules/admin/application/services';
import {
  ListApplicationsResponseDto,
  StatusApplicationsDto,
  ApplicationsQuery,
} from '@modules/admin/application/dto/admin.application.dto';
import { ApplicationEntity } from '@src/entities';

@Controller('admin/applications')
@ApiAdminApplications()
export class AdminApplicationsController {
  constructor(private readonly _applicationService: AdminApplicationsService) {}

  @ApiGetListApplicationsDecorator()
  @Get()
  async listApplications(
    @Query() query: ApplicationsQuery,
  ): Promise<ListApplicationsResponseDto> {
    return this._applicationService.listApplications(
      query.status,
      query.application_type,
      query.skip,
      query.limit,
    );
  }

  @ApiGetApplicationsIdDecorator()
  @Get(':id')
  async findApplicationsById(): Promise<void> {}

  @ApiPatchCompleteApplicationsDecorator()
  @Patch('/complete')
  async completeApplications(
    @Body() completeApplicationsDto: StatusApplicationsDto,
  ): Promise<ApplicationEntity[]> {
    return this._applicationService.completeApplications(
      completeApplicationsDto,
    );
  }

  @ApiPatchActiveApplicationsDecorator()
  @Patch('/active')
  async activeApplications(
    @Body() activeApplicationsDto: StatusApplicationsDto,
  ): Promise<ApplicationEntity[]> {
    return this._applicationService.activeApplications(activeApplicationsDto);
  }

  @ApiDeleteApplicationsDecorator()
  @Patch('/delete')
  async deleteApplications(
    @Body() deleteApplicationsDto: StatusApplicationsDto,
  ): Promise<ApplicationEntity[]> {
    return this._applicationService.deleteApplications(deleteApplicationsDto);
  }

  @ApiDeleteHardApplicationsDecorator()
  @Delete('/delete/:id')
  async hardDeleteApplications(@Param('id') id: number): Promise<void> {
    return this._applicationService.hardDeleteApplications(id);
  }
}
