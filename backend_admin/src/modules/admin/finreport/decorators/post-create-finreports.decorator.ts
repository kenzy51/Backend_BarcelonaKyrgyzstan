import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_FINREPORTS } from '@shared/utils';
import { CreateFinreportsInterceptor } from '@modules/admin/finreport/interceptors';
export const ApiPostCreateFinreportsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateFinreportsInterceptor),
    ApiOperation({ summary: 'Create Finreports' }),
    ApiOkResponse({
      description: 'Returns the finreport',
      content: {
        'application/json': {
          example: EXAMPLE_FINREPORTS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
