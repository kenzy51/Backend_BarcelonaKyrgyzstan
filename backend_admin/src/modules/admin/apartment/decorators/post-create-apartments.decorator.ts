import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_APARTMENTS } from '@shared/utils';
import { CreateApartmentsInterceptor } from '@modules/admin/apartment/interceptors';
export const ApiPostCreateApartmentsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateApartmentsInterceptor),
    ApiOperation({ summary: 'Create Apartments' }),
    ApiOkResponse({
      description: 'Returns the apartment',
      content: {
        'application/json': {
          example: EXAMPLE_APARTMENTS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
