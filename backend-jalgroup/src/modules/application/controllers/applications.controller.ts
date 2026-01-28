import { Body, Controller, Post } from '@nestjs/common';
import {
  ApiApplications,
  ApiPostCreateApplicationsDecorator,
} from '@modules/application/decorators';
import { ApplicationsService } from '@modules/application/services';
import { CreateApplicationsDto } from '@modules/application/dto/application.dto';
import { ApplicationEntity } from '@src/entities';

@Controller('/applications')
@ApiApplications()
export class ApplicationsController {
  constructor(private readonly _applicationService: ApplicationsService) {}
  @ApiPostCreateApplicationsDecorator()
  @Post()
  async createApplications(
    @Body() dto: CreateApplicationsDto,
  ): Promise<ApplicationEntity> {
    return this._applicationService.createApplications(dto);
  }
}
