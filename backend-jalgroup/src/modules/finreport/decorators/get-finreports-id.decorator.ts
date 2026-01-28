import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_FINREPORTS } from '@shared/utils';
import { FinreportsInterceptor } from '@src/modules/finreport/interceptors';
export const ApiGetFinreportsIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(FinreportsInterceptor),
    ApiOperation({
      summary: 'Find the finreports by Id',
    }),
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
