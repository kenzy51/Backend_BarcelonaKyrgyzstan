import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_CAMPS } from '@shared/utils';
import { CreateCampsInterceptor } from '@modules/admin/camp/interceptors';
export const ApiPostCreateCampsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateCampsInterceptor),
    ApiOperation({ summary: 'Create Camps' }),
    ApiOkResponse({
      description: 'Returns the camp',
      content: {
        'application/json': {
          example: EXAMPLE_CAMPS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
