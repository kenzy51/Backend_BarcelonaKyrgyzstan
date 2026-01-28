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
  ApiAdminKindergartens,
  ApiGetListKindergartensDecorator,
  ApiGetKindergartenIdDecorator,
  ApiPostCreateKindergartensDecorator,
  ApiPutUpdateKindergartensDecorator,
  ApiDeleteHardKindergartenDecorator,
} from '@modules/admin/kindergarten/decorators';
import { AdminKindergartensService } from '@modules/admin/kindergarten/services';
import {
  CreateKindergartensDto,
  ListKindergartensResponseDto,
  KindergartensQuery,
  UpdateKindergartensDto,
} from '@modules/admin/kindergarten/dto/admin.kindergarten.dto';
import { KindergartenEntity } from '@src/entities';

@Controller('admin/kindergartens')
@ApiAdminKindergartens()
export class AdminKindergartensController {
  constructor(
    private readonly _kindergartenService: AdminKindergartensService,
  ) {}

  @ApiPostCreateKindergartensDecorator()
  @Post()
  async createKindergartens(
    @Body() createKindergartensDto: CreateKindergartensDto,
  ): Promise<KindergartenEntity> {
    return this._kindergartenService.createKindergartens(
      createKindergartensDto,
    );
  }

  @ApiPutUpdateKindergartensDecorator()
  @Put(':id')
  async updateKindergartens(
    @Body() updateKindergartensDto: UpdateKindergartensDto,
    @Param('id') id: number,
  ): Promise<KindergartenEntity> {
    return this._kindergartenService.updateKindergartens(
      updateKindergartensDto,
      id,
    );
  }

  @ApiGetListKindergartensDecorator()
  @Get()
  async listKindergartens(
    @Query() query: KindergartensQuery,
  ): Promise<ListKindergartensResponseDto> {
    return this._kindergartenService.listKindergartens(
      query.skip,
      query.limit,
      query.kindergarten_type,
    );
  }

  @ApiGetKindergartenIdDecorator()
  @Get(':id')
  async findProjectsById(): Promise<void> {}

  @ApiDeleteHardKindergartenDecorator()
  @Delete('/delete/:id')
  async hardDeleteKindergarten(@Param('id') id: string): Promise<void> {
    return this._kindergartenService.hardDeleteKindergarten(id);
  }
}
