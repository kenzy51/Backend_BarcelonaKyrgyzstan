import { Body, Controller, Post } from '@nestjs/common';
import {
  ApiJalgroupApplications,
  ApiPostCreateJalgroupApplicationsDecorator,
} from '@modules/jalgroup-application/decorators';
import { JalgroupApplicationsService } from '@modules/jalgroup-application/services';
import { CreateJalgroupApplicationsDto } from '@modules/jalgroup-application/dto/jalgroup-application.dto';
import { JalgroupApplicationEntity } from '@src/entities';

@Controller('/jalgroup-applications')
@ApiJalgroupApplications()
export class JalgroupApplicationsController {
  constructor(
    private readonly _jalgroupApplicationService: JalgroupApplicationsService,
  ) {}
  @ApiPostCreateJalgroupApplicationsDecorator()
  @Post()
  async createJalgroupApplications(
    @Body() dto: CreateJalgroupApplicationsDto,
  ): Promise<JalgroupApplicationEntity> {
    return this._jalgroupApplicationService.createJalgroupApplications(dto);
  }
}
