import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Query,
} from '@nestjs/common';
import {
  ApiAdminVacancyReplies,
  ApiDeleteHardVacancyRepliesDecorator,
  ApiGetListVacancyRepliesDecorator,
  ApiGetVacancyRepliesIdDecorator,
  ApiPatchActiveVacancyRepliesDecorator,
} from '@modules/admin/vacancy-reply/decorators';
import { AdminVacancyRepliesService } from '@modules/admin/vacancy-reply/services';
import {
  ListVacancyRepliesResponseDto,
  StatusVacancyRepliesDto,
  VacancyRepliesQuery,
} from '@modules/admin/vacancy-reply/dto/admin.vacancy-reply.dto';
import { VacancyReplyEntity } from '@src/entities';
import { ApiPatchRejectVacancyRepliesDecorator } from '@modules/admin/vacancy-reply/decorators/patch-reject-vacancy-replies.decorator';
import { ApiPatchAcceptVacancyRepliesDecorator } from '@modules/admin/vacancy-reply/decorators/patch-accept-vacancy-replies.decorator';

@Controller('admin/vacancy-replies')
@ApiAdminVacancyReplies()
export class AdminVacancyRepliesController {
  constructor(
    private readonly _vacancyRepliesService: AdminVacancyRepliesService,
  ) {}

  @ApiGetListVacancyRepliesDecorator()
  @Get()
  async listVacancyReplies(
    @Query() query: VacancyRepliesQuery,
  ): Promise<ListVacancyRepliesResponseDto> {
    return this._vacancyRepliesService.listVacancyReplies(
      query.skip,
      query.limit,
      query.status,
      query.vacancy_reply_type,
    );
  }

  @ApiGetVacancyRepliesIdDecorator()
  @Get(':id')
  async findVacancyRepliesById(): Promise<void> {}

  @ApiDeleteHardVacancyRepliesDecorator()
  @Delete('/delete/:id')
  async hardDeleteVacancyReplies(@Param('id') id: number): Promise<void> {
    return this._vacancyRepliesService.hardDeleteVacancyReplies(id);
  }

  @ApiPatchActiveVacancyRepliesDecorator()
  @Patch('/active')
  async activeVacancyReplies(
    @Body() activeVacancyRepliesDto: StatusVacancyRepliesDto,
  ): Promise<VacancyReplyEntity[]> {
    return this._vacancyRepliesService.activeVacancyReplies(
      activeVacancyRepliesDto,
    );
  }

  @ApiPatchRejectVacancyRepliesDecorator()
  @Patch('/reject')
  async rejectVacancyReplies(
    @Body() rejectVacancyRepliesDto: StatusVacancyRepliesDto,
  ): Promise<VacancyReplyEntity[]> {
    return this._vacancyRepliesService.rejectVacancyReplies(
      rejectVacancyRepliesDto,
    );
  }

  @ApiPatchAcceptVacancyRepliesDecorator()
  @Patch('/accept')
  async acceptVacancyReplies(
    @Body() acceptVacancyRepliesDto: StatusVacancyRepliesDto,
  ): Promise<VacancyReplyEntity[]> {
    return this._vacancyRepliesService.acceptVacancyReplies(
      acceptVacancyRepliesDto,
    );
  }
}
