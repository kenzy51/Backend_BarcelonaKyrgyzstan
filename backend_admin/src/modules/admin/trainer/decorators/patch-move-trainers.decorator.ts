import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_TRAINERS } from '@shared/utils';
import { UpdateTrainersInterceptor } from '@src/modules/admin/trainer/interceptors';
export const ApiPatchMoveTrainersDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateTrainersInterceptor),
    ApiOperation({
      summary: 'Move trainers',
    }),
    ApiOkResponse({
      description: 'Returns the moved trainer',
      content: {
        'application/json': {
          example: EXAMPLE_TRAINERS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
