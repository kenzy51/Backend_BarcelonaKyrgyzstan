import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteTrainersInterceptor } from '@src/modules/admin/trainer/interceptors';
export const ApiDeleteHardTrainersDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteTrainersInterceptor),
    ApiOperation({
      summary: 'Delete news (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'Trainers Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
