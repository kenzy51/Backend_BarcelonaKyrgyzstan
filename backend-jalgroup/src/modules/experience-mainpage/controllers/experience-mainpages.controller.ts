import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiExperienceMainpages,
  ApiGetListExperienceMainpagesDecorator,
} from '@modules/experience-mainpage/decorators';
import { ExperienceMainpagesService } from '@modules/experience-mainpage/services';
import {
  ListExperienceMainpagesResponseDto,
  ExperienceMainpagesQuery,
} from '@modules/experience-mainpage/dto/experience-mainpage.dto';
import { ApiGetExperienceMainpagesIdDecorator } from '@modules/experience-mainpage/decorators';

@Controller('/experience-mainpages')
@ApiExperienceMainpages()
export class ExperienceMainpagesController {
  constructor(
    private readonly _experienceMainpageService: ExperienceMainpagesService,
  ) {}
  @ApiGetListExperienceMainpagesDecorator()
  @Get()
  async listExperienceMainpages(
    @Query() query: ExperienceMainpagesQuery,
  ): Promise<ListExperienceMainpagesResponseDto> {
    return this._experienceMainpageService.listExperienceMainpages(
      query.skip,
      query.limit,
    );
  }

  @ApiGetExperienceMainpagesIdDecorator()
  @Get(':id')
  async findExperienceMainpagesById(): Promise<void> {
    return;
  }
}
