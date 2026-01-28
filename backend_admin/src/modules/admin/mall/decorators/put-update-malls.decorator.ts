import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_MALLS } from '@shared/utils';
import { UpdateMallsInterceptor } from '@src/modules/admin/mall/interceptors';
export const ApiPutUpdateMallsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateMallsInterceptor),
    ApiOperation({ summary: 'Update Malls' }),
    ApiOkResponse({
      description: 'Returns the malls',
      content: {
        'application/json': {
          example: EXAMPLE_MALLS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
