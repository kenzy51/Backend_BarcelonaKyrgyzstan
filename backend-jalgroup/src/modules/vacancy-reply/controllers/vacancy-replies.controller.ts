import {
  BadRequestException,
  Body,
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiVacancyReplies,
  ApiPostCreateVacancyRepliesDecorator,
} from '@modules/vacancy-reply/decorators';
import { VacancyRepliesService } from '@modules/vacancy-reply/services';
import { CreateVacancyRepliesDto } from '@modules/vacancy-reply/dto/vacancy-reply.dto';
import { VacancyReplyEntity } from '@src/entities';
import { FileInterceptor } from '@nestjs/platform-express';
import { AllowedMimeTypes } from '@utils/index';
import { errorNameEnum } from '@constants/error';
import { ApiUploadFileDecorator } from '@src/modules/minio/decorators';
import { MinioSevrice } from '@src/modules/minio/services';

@Controller('/vacancy-replies')
@ApiVacancyReplies()
export class VacancyRepliesController {
  constructor(
    private readonly _vacancyReplyService: VacancyRepliesService,
    private readonly _minioService: MinioSevrice,
  ) {}
  @ApiPostCreateVacancyRepliesDecorator()
  @Post()
  async createVacancyReplies(
    @Body() dto: CreateVacancyRepliesDto,
  ): Promise<VacancyReplyEntity> {
    return this._vacancyReplyService.createVacancyReplies(dto);
  }

  @Post('file')
  @ApiUploadFileDecorator()
  @UseInterceptors(
    FileInterceptor('file', {
      limits: {
        fileSize: 2 * 1024 * 1024,
      },
    }),
  )
  async uploadFile(@UploadedFile() file: Express.Multer.File) {
    if (!AllowedMimeTypes.includes(file.mimetype))
      throw new BadRequestException(errorNameEnum.INVALID_FILE_TYPE);
    return this._minioService.uploadFile(file, 'resume');
  }
}
