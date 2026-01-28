import {
  ApiOkResponse,
  ApiOperation,
  ApiConsumes,
  ApiBody,
  ApiPayloadTooLargeResponse,
  ApiBadRequestResponse,
} from '@nestjs/swagger';
import { applyDecorators } from '@nestjs/common';
import { UploadFileDto } from '../dto';

export const ApiUploadFileDecorator = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiConsumes('multipart/form-data'),
    ApiOperation({ summary: 'Upload a single file' }),

    ApiBody({
      description: 'List of files to upload',
      type: UploadFileDto,
    }),
    ApiPayloadTooLargeResponse({
      description: 'File size is more than 2 megabytes',
      content: {
        'application/json': {
          example: {
            statusCode: 413,
            message: 'File too large',
            error: 'Payload Too Large',
          },
        },
      },
    }),
    ApiBadRequestResponse({
      description: '',
      content: {
        'application/json': {
          example: {
            statusCode: 400,
            message: 'Invalid file type',
            error: 'Bad Request',
          },
        },
      },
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
