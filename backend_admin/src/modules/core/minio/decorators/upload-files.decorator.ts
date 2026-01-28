import {
  ApiOkResponse,
  ApiOperation,
  ApiConsumes,
  ApiBody,
} from '@nestjs/swagger';
import { applyDecorators } from '@nestjs/common';
import { UploadFilesDto } from '../dto/upload.dto';

export const ApiUploadFilesDecorator = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiOperation({ summary: 'Upload multiple files' }),
    ApiConsumes('multipart/form-data'),
    ApiBody({
      description: 'List of files to upload',
      type: UploadFilesDto,
    }),
    ApiOkResponse({
      description: '',
      content: {
        'application/json': {
          example: {
            statusCode: 200,
            urls: ['http://minio.domen.kg/data/filename'],
          },
        },
      },
    }),
  );
