import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_CLINICS } from '@shared/utils';
import { ClinicsInterceptor } from '@src/modules/clinic/interceptors';
export const ApiGetClinicsIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(ClinicsInterceptor),
    ApiOperation({
      summary: 'Find the clinics by Id',
    }),
    ApiOkResponse({
      description: 'Returns the clinics',
      content: {
        'application/json': {
          example: EXAMPLE_CLINICS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
EXAMPLE_CLINICS;
