import {
  Controller,
  Delete,
  Param,
  Post,
  Query,
  UploadedFile,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { MinioSevrice } from './minio.service';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { ApiAdminMinio } from './decorators/admin-minio.decorator';
import { ApiUploadFilesDecorator } from './decorators/upload-files.decorator';
import { ApiUploadFileDecorator } from './decorators/upload-file.decorator';
import { IsPublic } from './decorators/is-public.decorator';
import { ApiParam } from '@nestjs/swagger';
import { DeleteFileDto } from './dto/delete.dto';
import { ResizeDto } from './dto/upload.dto';

@Controller('/upload')
@ApiAdminMinio()
export class MinioController {
  constructor(private readonly fileService: MinioSevrice) {}

  @Post('files')
  @ApiUploadFilesDecorator()
  @UseInterceptors(FilesInterceptor('files', 10))
  async uploadFiles(@UploadedFiles() files: Express.Multer.File[]) {
    return this.fileService.uploadFiles(files);
  }

  @Post('file')
  @ApiUploadFileDecorator()
  @IsPublic()
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(
    @UploadedFile() file: Express.Multer.File,
    @Query() resize: ResizeDto,
  ) {
    return this.fileService.uploadFile(file, resize);
  }

  @Delete('/:file')
  @ApiParam({ name: 'file', type: String })
  async deleteFiles(@Param() fileDto: DeleteFileDto) {
    return this.fileService.deleteFile(fileDto);
  }
}
