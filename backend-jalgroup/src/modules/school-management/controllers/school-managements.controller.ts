import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiSchoolManagements,
  ApiGetListSchoolManagementsDecorator,
  ApiGetSchoolManagementsIdDecorator,
} from '@modules/school-management/decorators';
import { SchoolManagementsService } from '@modules/school-management/services';
import {
  ListSchoolManagementsResponseDto,
  SchoolManagementsQuery,
} from '@modules/school-management/dto';

@Controller('/school-managements')
@ApiSchoolManagements()
export class SchoolManagementsController {
  constructor(
    private readonly _schoolManagementService: SchoolManagementsService,
  ) {}

  @ApiGetListSchoolManagementsDecorator()
  @Get()
  async listSchoolManagements(
    @Query() query: SchoolManagementsQuery,
  ): Promise<ListSchoolManagementsResponseDto> {
    return this._schoolManagementService.listSchoolManagements(
      query.skip,
      query.limit,
      query.school_management_type,
    );
  }

  @ApiGetSchoolManagementsIdDecorator()
  @Get(':id')
  async findSchoolManagementsById(): Promise<void> {
    return;
  }
}
