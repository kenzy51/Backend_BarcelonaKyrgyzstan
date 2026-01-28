import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_CLINICS } from '@shared/utils';
export const ApiGetListClinicsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'clinic_type', type: String, required: false }),
    ApiOperation({
      summary: 'Find list of clinics',
    }),
    ApiOkResponse({
      description: 'Returns the clinics',
      content: {
        'application/json': {
          example: [EXAMPLE_CLINICS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
