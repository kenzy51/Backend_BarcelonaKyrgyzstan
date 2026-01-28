import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_CAMPS } from '@shared/utils';
import { UpdateCampsInterceptor } from '@src/modules/admin/camp/interceptors';
export const ApiPutUpdateCampsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateCampsInterceptor),
    ApiOperation({ summary: 'Update Camps' }),
    ApiOkResponse({
      description: 'Returns the camps',
      content: {
        'application/json': {
          example: EXAMPLE_CAMPS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
