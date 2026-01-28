import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_APARTMENTS } from '@shared/utils';
import { ApartmentsInterceptor } from '@src/modules/admin/apartment/interceptors';
export const ApiGetApartmentIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(ApartmentsInterceptor),
    ApiOperation({
      summary: 'Find the apartments by Id',
    }),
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
