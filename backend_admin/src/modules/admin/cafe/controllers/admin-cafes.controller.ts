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
  ApiAdminCafes,
  ApiGetListCafesDecorator,
  ApiGetCafeIdDecorator,
  ApiPostCreateCafesDecorator,
  ApiPutUpdateCafesDecorator,
  ApiDeleteHardCafeDecorator,
} from '@modules/admin/cafe/decorators';
import { AdminCafesService } from '@modules/admin/cafe/services';
import {
  CreateCafesDto,
  ListCafesResponseDto,
  CafesQuery,
  UpdateCafesDto,
} from '@modules/admin/cafe/dto/admin.cafe.dto';
import { CafeEntity } from '@src/entities';

@Controller('admin/cafes')
@ApiAdminCafes()
export class AdminCafesController {
  constructor(private readonly _cafeService: AdminCafesService) {}

  @ApiPostCreateCafesDecorator()
  @Post()
  async createCafes(
    @Body() createCafesDto: CreateCafesDto,
  ): Promise<CafeEntity> {
    return this._cafeService.createCafes(createCafesDto);
  }

  @ApiPutUpdateCafesDecorator()
  @Put(':id')
  async updateCafes(
    @Body() updateCafesDto: UpdateCafesDto,
    @Param('id') id: number,
  ): Promise<CafeEntity> {
    return this._cafeService.updateCafes(updateCafesDto, id);
  }

  @ApiGetListCafesDecorator()
  @Get()
  async listCafes(@Query() query: CafesQuery): Promise<ListCafesResponseDto> {
    return this._cafeService.listCafes(
      query.skip,
      query.limit,
      query.cafe_type,
    );
  }

  @ApiGetCafeIdDecorator()
  @Get(':id')
  async findProjectsById(): Promise<void> {}

  @ApiDeleteHardCafeDecorator()
  @Delete('/delete/:id')
  async hardDeleteCafe(@Param('id') id: string): Promise<void> {
    return this._cafeService.hardDeleteCafe(id);
  }
}
