import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_TRAINERS } from '@shared/utils';
import { StatusTrainersInterceptor } from '@src/modules/admin/trainer/interceptors';
export const ApiPatchArchiveTrainersDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(StatusTrainersInterceptor),
    ApiOperation({
      summary: 'Archive trainers',
    }),
    ApiOkResponse({
      description: 'Returns the updated trainers',
      content: {
        'application/json': {
          example: [EXAMPLE_TRAINERS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
