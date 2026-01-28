import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_MANAGEMENTS } from '@shared/utils';
import { StatusManagementsInterceptor } from '@src/modules/admin/management/interceptors';
export const ApiDeleteManagementsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(StatusManagementsInterceptor),
    ApiOperation({
      summary: 'Delete managements (Soft)',
    }),
    ApiOkResponse({
      description: 'Returns the updated managements',
      content: {
        'application/json': {
          example: [EXAMPLE_MANAGEMENTS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
