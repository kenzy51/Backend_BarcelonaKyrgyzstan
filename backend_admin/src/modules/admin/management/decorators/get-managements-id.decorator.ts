import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_MANAGEMENTS } from '@shared/utils';
import { ManagementsInterceptor } from '@src/modules/admin/management/interceptors';
export const ApiGetManagementsIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(ManagementsInterceptor),
    ApiOperation({
      summary: 'Find the managements by Id',
    }),
    ApiOkResponse({
      description: 'Returns the managements',
      content: {
        'application/json': {
          example: EXAMPLE_MANAGEMENTS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
