import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import {
  ApiAdminApartments,
  ApiGetListApartmentsDecorator,
  ApiGetApartmentIdDecorator,
  ApiPostCreateApartmentsDecorator,
  ApiPutUpdateApartmentsDecorator,
  ApiPatchSoldApartmentsDecorator,
  ApiPatchActiveApartmentsDecorator,
  ApiDeleteApartmentsDecorator,
  ApiDeleteHardApartmentsDecorator,
} from '@modules/admin/apartment/decorators';
import { AdminApartmentsService } from '@modules/admin/apartment/services';
import {
  CreateApartmentsDto,
  ListApartmentsResponseDto,
  ApartmentsQuery,
  UpdateApartmentsDto,
  StatusApartmentsDto,
} from '@modules/admin/apartment/dto/admin.apartment.dto';
import { ApartmentEntity } from '@src/entities';

@Controller('admin/apartments')
@ApiAdminApartments()
export class AdminApartmentsController {
  constructor(private readonly _apartmentService: AdminApartmentsService) {}

  @ApiPostCreateApartmentsDecorator()
  @Post()
  async createApartments(
    @Body() createApartmentsDto: CreateApartmentsDto,
  ): Promise<ApartmentEntity> {
    return this._apartmentService.createApartments(createApartmentsDto);
  }

  @ApiPutUpdateApartmentsDecorator()
  @Put(':id')
  async updateApartments(
    @Body() updateApartmentsDto: UpdateApartmentsDto,
    @Param('id') id: number,
  ): Promise<ApartmentEntity> {
    return this._apartmentService.updateApartments(updateApartmentsDto, id);
  }

  @ApiGetListApartmentsDecorator()
  @Get()
  async listApartments(
    @Query() query: ApartmentsQuery,
  ): Promise<ListApartmentsResponseDto> {
    return this._apartmentService.listApartments(
      query.skip,
      query.limit,
      query.status,
      query.type,
      query.quarter_completion,
      query.decoration,
    );
  }

  @ApiGetApartmentIdDecorator()
  @Get(':id')
  async findProjectsById(): Promise<void> {}

  @ApiPatchSoldApartmentsDecorator()
  @Patch('/sold')
  async soldApartments(
    @Body() soldApartmentsDto: StatusApartmentsDto,
  ): Promise<ApartmentEntity[]> {
    return this._apartmentService.soldApartments(soldApartmentsDto);
  }

  @ApiPatchActiveApartmentsDecorator()
  @Patch('/active')
  async activeApartments(
    @Body() activeApartmentsDto: StatusApartmentsDto,
  ): Promise<ApartmentEntity[]> {
    return this._apartmentService.activeApartments(activeApartmentsDto);
  }

  @ApiDeleteApartmentsDecorator()
  @Patch('/delete')
  async deleteApartments(
    @Body() deleteApartmentsDto: StatusApartmentsDto,
  ): Promise<ApartmentEntity[]> {
    return this._apartmentService.deleteApartments(deleteApartmentsDto);
  }

  @ApiDeleteHardApartmentsDecorator()
  @Delete('/delete/:id')
  async hardDeleteApartments(@Param('id') id: number): Promise<void> {
    return this._apartmentService.hardDeleteApartments(id);
  }
}
