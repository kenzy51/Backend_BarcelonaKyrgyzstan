import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_APARTMENTS } from '@shared/utils';
import { UpdateApartmentsInterceptor } from '@src/modules/admin/apartment/interceptors';
export const ApiPutUpdateApartmentsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateApartmentsInterceptor),
    ApiOperation({ summary: 'Update Apartments' }),
    ApiOkResponse({
      description: 'Returns the apartments',
      content: {
        'application/json': {
          example: EXAMPLE_APARTMENTS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
