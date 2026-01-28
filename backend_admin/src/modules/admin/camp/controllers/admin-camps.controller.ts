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
  ApiAdminCamps,
  ApiGetListCampsDecorator,
  ApiGetCampIdDecorator,
  ApiPostCreateCampsDecorator,
  ApiPutUpdateCampsDecorator,
  ApiDeleteHardCampDecorator,
} from '@modules/admin/camp/decorators';
import { AdminCampsService } from '@modules/admin/camp/services';
import {
  CreateCampsDto,
  ListCampsResponseDto,
  CampsQuery,
  UpdateCampsDto,
} from '@modules/admin/camp/dto/admin.camp.dto';
import { CampEntity } from '@src/entities';

@Controller('admin/camps')
@ApiAdminCamps()
export class AdminCampsController {
  constructor(private readonly _campService: AdminCampsService) {}

  @ApiPostCreateCampsDecorator()
  @Post()
  async createCamps(
    @Body() createCampsDto: CreateCampsDto,
  ): Promise<CampEntity> {
    return this._campService.createCamps(createCampsDto);
  }

  @ApiPutUpdateCampsDecorator()
  @Put(':id')
  async updateCamps(
    @Body() updateCampsDto: UpdateCampsDto,
    @Param('id') id: number,
  ): Promise<CampEntity> {
    return this._campService.updateCamps(updateCampsDto, id);
  }

  @ApiGetListCampsDecorator()
  @Get()
  async listCamps(@Query() query: CampsQuery): Promise<ListCampsResponseDto> {
    return this._campService.listCamps(
      query.skip,
      query.limit,
      query.camp_type,
    );
  }

  @ApiGetCampIdDecorator()
  @Get(':id')
  async findProjectsById(): Promise<void> {}

  @ApiDeleteHardCampDecorator()
  @Delete('/delete/:id')
  async hardDeleteCamp(@Param('id') id: string): Promise<void> {
    return this._campService.hardDeleteCamp(id);
  }
}
