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
  ApiAdminSchoolManagements,
  ApiDeleteHardSchoolManagementsDecorator,
  ApiDeleteSchoolManagementsDecorator,
  ApiGetListSchoolManagementsDecorator,
  ApiGetSchoolManagementsIdDecorator,
  ApiPatchActiveSchoolManagementsDecorator,
  ApiPatchArchiveSchoolManagementsDecorator,
  ApiPostCreateSchoolManagementsDecorator,
  ApiPutUpdateSchoolManagementsDecorator,
} from '@modules/admin/school-management/decorators';
import { AdminSchoolManagementsService } from '@modules/admin/school-management/services';
import {
  CreateSchoolManagementsDto,
  ListSchoolManagementsResponseDto,
  StatusSchoolManagementsDto,
  SchoolManagementsQuery,
  UpdateSchoolManagementsDto,
} from '@modules/admin/school-management/dto/admin.school-management.dto';
import { SchoolManagementEntity } from '@src/entities';

@Controller('admin/school-managements')
@ApiAdminSchoolManagements()
export class AdminSchoolManagementsController {
  constructor(
    private readonly _schoolSchoolManagementService: AdminSchoolManagementsService,
  ) {}

  @ApiPostCreateSchoolManagementsDecorator()
  @Post()
  async createSchoolManagements(
    @Body() createSchoolManagementsDto: CreateSchoolManagementsDto,
  ): Promise<SchoolManagementEntity> {
    return this._schoolSchoolManagementService.createSchoolManagements(
      createSchoolManagementsDto,
    );
  }

  @ApiPutUpdateSchoolManagementsDecorator()
  @Put(':id')
  async updateSchoolManagements(
    @Body() updateSchoolManagementsDto: UpdateSchoolManagementsDto,
    @Param('id') id: number,
  ): Promise<SchoolManagementEntity> {
    return this._schoolSchoolManagementService.updateSchoolManagements(
      updateSchoolManagementsDto,
      id,
    );
  }

  @ApiGetListSchoolManagementsDecorator()
  @Get()
  async listSchoolManagements(
    @Query() query: SchoolManagementsQuery,
  ): Promise<ListSchoolManagementsResponseDto> {
    return this._schoolSchoolManagementService.listSchoolManagements(
      query.status,
      query.school_management_type,
      query.skip,
      query.limit,
    );
  }

  @ApiGetSchoolManagementsIdDecorator()
  @Get(':id')
  async findSchoolManagementsById(): Promise<void> {}

  @ApiPatchArchiveSchoolManagementsDecorator()
  @Patch('/archive')
  async archiveSchoolManagements(
    @Body() archiveSchoolManagementsDto: StatusSchoolManagementsDto,
  ): Promise<SchoolManagementEntity[]> {
    return this._schoolSchoolManagementService.archiveSchoolManagements(
      archiveSchoolManagementsDto,
    );
  }

  @ApiPatchActiveSchoolManagementsDecorator()
  @Patch('/active')
  async activeSchoolManagements(
    @Body() activeSchoolManagementsDto: StatusSchoolManagementsDto,
  ): Promise<SchoolManagementEntity[]> {
    return this._schoolSchoolManagementService.activeSchoolManagements(
      activeSchoolManagementsDto,
    );
  }

  @ApiDeleteSchoolManagementsDecorator()
  @Patch('/delete')
  async deleteSchoolManagements(
    @Body() deleteSchoolManagementsDto: StatusSchoolManagementsDto,
  ): Promise<SchoolManagementEntity[]> {
    return this._schoolSchoolManagementService.deleteSchoolManagements(
      deleteSchoolManagementsDto,
    );
  }

  @ApiDeleteHardSchoolManagementsDecorator()
  @Delete('/delete/:id')
  async hardDeleteSchoolManagements(@Param('id') id: number): Promise<void> {
    return this._schoolSchoolManagementService.hardDeleteSchoolManagements(id);
  }
}
