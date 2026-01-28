import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_TRAINERS } from '@shared/utils';
import { TrainersInterceptor } from '@src/modules/admin/trainer/interceptors';
export const ApiGetTrainersIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(TrainersInterceptor),
    ApiOperation({
      summary: 'Find the trainers by Id',
    }),
    ApiOkResponse({
      description: 'Returns the trainers',
      content: {
        'application/json': {
          example: EXAMPLE_TRAINERS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
