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
  ApiAdminManagements,
  ApiDeleteHardManagementsDecorator,
  ApiDeleteManagementsDecorator,
  ApiGetListManagementsDecorator,
  ApiGetManagementsIdDecorator,
  ApiPatchActiveManagementsDecorator,
  ApiPatchArchiveManagementsDecorator,
  ApiPostCreateManagementsDecorator,
  ApiPutUpdateManagementsDecorator,
} from '@modules/admin/management/decorators';
import { AdminManagementsService } from '@modules/admin/management/services';
import {
  CreateManagementsDto,
  ListManagementsResponseDto,
  StatusManagementsDto,
  ManagementsQuery,
  UpdateManagementsDto,
} from '@modules/admin/management/dto/admin.management.dto';
import { ManagementEntity } from '@src/entities';

@Controller('admin/managements')
@ApiAdminManagements()
export class AdminManagementsController {
  constructor(private readonly _managementService: AdminManagementsService) {}

  @ApiPostCreateManagementsDecorator()
  @Post()
  async createManagements(
    @Body() createManagementsDto: CreateManagementsDto,
  ): Promise<ManagementEntity> {
    return this._managementService.createManagements(createManagementsDto);
  }

  @ApiPutUpdateManagementsDecorator()
  @Put(':id')
  async updateManagements(
    @Body() updateManagementsDto: UpdateManagementsDto,
    @Param('id') id: number,
  ): Promise<ManagementEntity> {
    return this._managementService.updateManagements(updateManagementsDto, id);
  }

  @ApiGetListManagementsDecorator()
  @Get()
  async listManagements(
    @Query() query: ManagementsQuery,
  ): Promise<ListManagementsResponseDto> {
    return this._managementService.listManagements(
      query.status,
      query.management_type,
      query.skip,
      query.limit,
    );
  }

  @ApiGetManagementsIdDecorator()
  @Get(':id')
  async findManagementsById(): Promise<void> {}

  @ApiPatchArchiveManagementsDecorator()
  @Patch('/archive')
  async archiveManagements(
    @Body() archiveManagementsDto: StatusManagementsDto,
  ): Promise<ManagementEntity[]> {
    return this._managementService.archiveManagements(archiveManagementsDto);
  }

  @ApiPatchActiveManagementsDecorator()
  @Patch('/active')
  async activeManagements(
    @Body() activeManagementsDto: StatusManagementsDto,
  ): Promise<ManagementEntity[]> {
    return this._managementService.activeManagements(activeManagementsDto);
  }

  @ApiDeleteManagementsDecorator()
  @Patch('/delete')
  async deleteManagements(
    @Body() deleteManagementsDto: StatusManagementsDto,
  ): Promise<ManagementEntity[]> {
    return this._managementService.deleteManagements(deleteManagementsDto);
  }

  @ApiDeleteHardManagementsDecorator()
  @Delete('/delete/:id')
  async hardDeleteManagements(@Param('id') id: number): Promise<void> {
    return this._managementService.hardDeleteManagements(id);
  }
}
