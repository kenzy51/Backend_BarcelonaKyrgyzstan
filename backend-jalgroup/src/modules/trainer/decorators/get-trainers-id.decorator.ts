import {
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
} from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_TRAINERS } from '@shared/utils';
import { TrainersInterceptor } from '@src/modules/trainer/interceptors';
export const ApiGetTrainersIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiParam({ name: 'id', type: Number }),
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
    ApiNotFoundResponse({
      description: 'Returns the product category not found',
      content: {
        'application/json': {
          example: {
            statusCode: 404,
            message: 'Product Categories Not Found',
            error: 'Not Found',
          },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
