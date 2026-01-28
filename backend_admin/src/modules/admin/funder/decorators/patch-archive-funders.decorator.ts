import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_FUNDERS } from '@shared/utils';
import { StatusFundersInterceptor } from '@src/modules/admin/funder/interceptors';
export const ApiPatchArchiveFundersDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(StatusFundersInterceptor),
    ApiOperation({
      summary: 'Archive funders',
    }),
    ApiOkResponse({
      description: 'Returns the updated funders',
      content: {
        'application/json': {
          example: [EXAMPLE_FUNDERS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
