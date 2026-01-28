import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_MANAGEMENTS } from '@shared/utils';
import { UpdateManagementsInterceptor } from '@src/modules/admin/management/interceptors';
export const ApiPutUpdateManagementsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateManagementsInterceptor),
    ApiOperation({ summary: 'Update Managements' }),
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
