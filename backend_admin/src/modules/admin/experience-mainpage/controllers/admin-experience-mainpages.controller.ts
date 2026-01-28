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
  ApiAdminExperienceMainpages,
  ApiGetListExperienceMainpagesDecorator,
  ApiGetExperienceMainpageIdDecorator,
  ApiPostCreateExperienceMainpagesDecorator,
  ApiPutUpdateExperienceMainpagesDecorator,
  ApiDeleteHardExperienceMainpageDecorator,
} from '@modules/admin/experience-mainpage/decorators';
import { AdminExperienceMainpagesService } from '@modules/admin/experience-mainpage/services';
import {
  CreateExperienceMainpagesDto,
  ListExperienceMainpagesResponseDto,
  ExperienceMainpagesQuery,
  UpdateExperienceMainpagesDto,
} from '@modules/admin/experience-mainpage/dto/admin.experience-mainpage.dto';
import { ExperienceMainpageEntity } from '@src/entities';

@Controller('admin/experience-mainpages')
@ApiAdminExperienceMainpages()
export class AdminExperienceMainpagesController {
  constructor(
    private readonly _experienceMainpageService: AdminExperienceMainpagesService,
  ) {}

  @ApiPostCreateExperienceMainpagesDecorator()
  @Post()
  async createExperienceMainpages(
    @Body() createExperienceMainpagesDto: CreateExperienceMainpagesDto,
  ): Promise<ExperienceMainpageEntity> {
    return this._experienceMainpageService.createExperienceMainpages(
      createExperienceMainpagesDto,
    );
  }

  @ApiPutUpdateExperienceMainpagesDecorator()
  @Put(':id')
  async updateExperienceMainpages(
    @Body() updateExperienceMainpagesDto: UpdateExperienceMainpagesDto,
    @Param('id') id: number,
  ): Promise<ExperienceMainpageEntity> {
    return this._experienceMainpageService.updateExperienceMainpages(
      updateExperienceMainpagesDto,
      id,
    );
  }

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

  @ApiGetExperienceMainpageIdDecorator()
  @Get(':id')
  async findProjectsById(): Promise<void> {}

  @ApiDeleteHardExperienceMainpageDecorator()
  @Delete('/delete/:id')
  async hardDeleteExperienceMainpage(@Param('id') id: string): Promise<void> {
    return this._experienceMainpageService.hardDeleteExperienceMainpage(id);
  }
}
