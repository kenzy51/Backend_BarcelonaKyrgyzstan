import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_FUNDERS } from '@shared/utils';
import { FundersInterceptor } from '@src/modules/funder/interceptors';
export const ApiGetFundersIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(FundersInterceptor),
    ApiOperation({
      summary: 'Find the funders by Id',
    }),
    ApiOkResponse({
      description: 'Returns the funders',
      content: {
        'application/json': {
          example: EXAMPLE_FUNDERS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
