import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_FUNDERS } from '@shared/utils';
import { UpdateFundersInterceptor } from '@src/modules/admin/funder/interceptors';
export const ApiPutUpdateFundersDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateFundersInterceptor),
    ApiOperation({ summary: 'Update Funders' }),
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
