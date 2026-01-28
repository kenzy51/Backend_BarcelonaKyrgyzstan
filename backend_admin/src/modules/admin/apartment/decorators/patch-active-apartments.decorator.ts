import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_APARTMENTS } from '@shared/utils';
import { StatusApartmentsInterceptor } from '@src/modules/admin/apartment/interceptors';
export const ApiPatchActiveApartmentsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(StatusApartmentsInterceptor),
    ApiOperation({
      summary: 'Active apartments',
    }),
    ApiOkResponse({
      description: 'Returns the updated apartments',
      content: {
        'application/json': {
          example: [EXAMPLE_APARTMENTS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
