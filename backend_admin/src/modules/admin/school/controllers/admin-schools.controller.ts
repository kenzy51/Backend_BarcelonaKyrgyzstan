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
  ApiAdminSchools,
  ApiDeleteHardSchoolDecorator,
  ApiGetListSchoolsDecorator,
  ApiGetSchoolIdDecorator,
  ApiPostCreateSchoolsDecorator,
  ApiPutUpdateSchoolsDecorator,
} from '@modules/admin/school/decorators';
import { AdminSchoolsService } from '@modules/admin/school/services';
import {
  CreateSchoolsDto,
  ListSchoolsResponseDto,
  SchoolsQuery,
  UpdateSchoolsDto,
} from '@modules/admin/school/dto/admin.school.dto';
import { SchoolEntity } from '@src/entities';

@Controller('admin/schools')
@ApiAdminSchools()
export class AdminSchoolsController {
  constructor(private readonly _schoolService: AdminSchoolsService) {}

  @ApiPostCreateSchoolsDecorator()
  @Post()
  async createSchools(
    @Body() createSchoolsDto: CreateSchoolsDto,
  ): Promise<SchoolEntity> {
    return this._schoolService.createSchools(createSchoolsDto);
  }

  @ApiPutUpdateSchoolsDecorator()
  @Put(':id')
  async updateSchools(
    @Body() updateSchoolsDto: UpdateSchoolsDto,
    @Param('id') id: number,
  ): Promise<SchoolEntity> {
    return this._schoolService.updateSchools(updateSchoolsDto, id);
  }

  @ApiGetListSchoolsDecorator()
  @Get()
  async listSchools(
    @Query() query: SchoolsQuery,
  ): Promise<ListSchoolsResponseDto> {
    return this._schoolService.listSchools(
      query.skip,
      query.limit,
      query.school_type,
    );
  }

  @ApiGetSchoolIdDecorator()
  @Get(':id')
  async findProjectsById(): Promise<void> {}

  @ApiDeleteHardSchoolDecorator()
  @Delete('/delete/:id')
  async hardDeleteSchool(@Param('id') id: string): Promise<void> {
    return this._schoolService.hardDeleteSchool(id);
  }
}
