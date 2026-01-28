import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_FINREPORTS } from '@shared/utils';
import { UpdateFinreportsInterceptor } from '@src/modules/admin/finreport/interceptors';
export const ApiPutUpdateFinreportsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateFinreportsInterceptor),
    ApiOperation({ summary: 'Update Finreports' }),
    ApiOkResponse({
      description: 'Returns the finreports',
      content: {
        'application/json': {
          example: EXAMPLE_FINREPORTS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
