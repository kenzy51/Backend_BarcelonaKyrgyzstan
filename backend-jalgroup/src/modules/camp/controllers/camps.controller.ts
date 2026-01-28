import { Controller, Get, Query } from '@nestjs/common';
import { ApiCamps, ApiGetListCampsDecorator } from '@modules/camp/decorators';
import { CampsService } from '@modules/camp/services';
import { ListCampsResponseDto, CampsQuery } from '@modules/camp/dto/camp.dto';
import { ApiGetCampsIdDecorator } from '@modules/camp/decorators';

@Controller('/camps')
@ApiCamps()
export class CampsController {
  constructor(private readonly _campService: CampsService) {}
  @ApiGetListCampsDecorator()
  @Get()
  async listCamps(@Query() query: CampsQuery): Promise<ListCampsResponseDto> {
    return this._campService.listCamps(
      query.skip,
      query.limit,
      query.camp_type,
    );
  }

  @ApiGetCampsIdDecorator()
  @Get(':id')
  async findCampsById(): Promise<void> {
    return;
  }
}
