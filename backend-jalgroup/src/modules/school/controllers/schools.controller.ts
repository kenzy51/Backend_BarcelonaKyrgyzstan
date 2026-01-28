import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiSchools,
  ApiGetListSchoolsDecorator,
} from '@modules/school/decorators';
import { SchoolsService } from '@modules/school/services';
import {
  ListSchoolsResponseDto,
  SchoolsQuery,
} from '@modules/school/dto/school.dto';
import { ApiGetSchoolsIdDecorator } from '@modules/school/decorators';

@Controller('/schools')
@ApiSchools()
export class SchoolsController {
  constructor(private readonly _schoolService: SchoolsService) {}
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

  @ApiGetSchoolsIdDecorator()
  @Get(':id')
  async findSchoolsById(): Promise<void> {
    return;
  }
}
