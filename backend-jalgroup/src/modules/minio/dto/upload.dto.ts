import { ApiFileProperty } from '../decorators/api-file.decorator';

export class UploadFileDto {
  @ApiFileProperty()
  file: Express.Multer.File;
}
