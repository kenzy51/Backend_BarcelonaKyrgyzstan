import {
  ApiOkResponse,
  ApiOperation,
  ApiConsumes,
  ApiBody,
} from '@nestjs/swagger';
import { applyDecorators } from '@nestjs/common';
import { UploadFileDto } from '../dto/upload.dto';

export const ApiUploadFileDecorator = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiConsumes('multipart/form-data'),
    ApiOperation({ summary: 'Upload a single file' }),

    ApiBody({
      description: 'List of files to upload',
      type: UploadFileDto,
    }),
    ApiOkResponse({
      description: '',
      content: {
        'application/json': {
          example: {
            statusCode: 200,
            url: 'http://minio.domen.kg/data/filename',
          },
        },
      },
    }),
  );
