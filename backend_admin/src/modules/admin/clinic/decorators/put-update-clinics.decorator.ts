import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_CLINICS } from '@shared/utils';
import { UpdateClinicsInterceptor } from '@src/modules/admin/clinic/interceptors';
export const ApiPutUpdateClinicsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateClinicsInterceptor),
    ApiOperation({ summary: 'Update Clinics' }),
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
