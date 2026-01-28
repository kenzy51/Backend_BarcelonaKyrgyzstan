import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_CLINICS } from '@shared/utils';
import { CreateClinicsInterceptor } from '@modules/admin/clinic/interceptors';
export const ApiPostCreateClinicsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateClinicsInterceptor),
    ApiOperation({ summary: 'Create Clinics' }),
    ApiOkResponse({
      description: 'Returns the clinic',
      content: {
        'application/json': {
          example: EXAMPLE_CLINICS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
