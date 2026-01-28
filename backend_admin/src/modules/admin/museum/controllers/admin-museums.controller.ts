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
  ApiAdminMuseums,
  ApiDeleteHardMuseumDecorator,
  ApiGetListMuseumsDecorator,
  ApiGetMuseumIdDecorator,
  ApiPostCreateMuseumsDecorator,
  ApiPutUpdateMuseumsDecorator,
} from '@modules/admin/museum/decorators';
import { AdminMuseumsService } from '@modules/admin/museum/services';
import {
  CreateMuseumsDto,
  ListMuseumsResponseDto,
  MuseumsQuery,
  UpdateMuseumsDto,
} from '@modules/admin/museum/dto/admin.museum.dto';
import { MuseumEntity } from '@src/entities';

@Controller('admin/museums')
@ApiAdminMuseums()
export class AdminMuseumsController {
  constructor(private readonly _museumService: AdminMuseumsService) {}

  @ApiPostCreateMuseumsDecorator()
  @Post()
  async createMuseums(
    @Body() createMuseumsDto: CreateMuseumsDto,
  ): Promise<MuseumEntity> {
    return this._museumService.createMuseums(createMuseumsDto);
  }

  @ApiPutUpdateMuseumsDecorator()
  @Put(':id')
  async updateMuseums(
    @Body() updateMuseumsDto: UpdateMuseumsDto,
    @Param('id') id: number,
  ): Promise<MuseumEntity> {
    return this._museumService.updateMuseums(updateMuseumsDto, id);
  }

  @ApiGetListMuseumsDecorator()
  @Get()
  async listMuseums(
    @Query() query: MuseumsQuery,
  ): Promise<ListMuseumsResponseDto> {
    return this._museumService.listMuseums(
      query.skip,
      query.limit,
      query.museum_type,
    );
  }

  @ApiGetMuseumIdDecorator()
  @Get(':id')
  async findProjectsById(): Promise<void> {}

  @ApiDeleteHardMuseumDecorator()
  @Delete('/delete/:id')
  async hardDeleteMuseum(@Param('id') id: string): Promise<void> {
    return this._museumService.hardDeleteMuseum(id);
  }
}
