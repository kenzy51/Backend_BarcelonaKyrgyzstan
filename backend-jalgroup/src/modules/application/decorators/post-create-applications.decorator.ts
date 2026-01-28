import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_APPLICATIONS } from '@shared/utils';
import { CreateApplicationsInterceptor } from '@modules/application/interceptors';
export const ApiPostCreateApplicationsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateApplicationsInterceptor),
    ApiOperation({ summary: 'Create Applications' }),
    ApiOkResponse({
      description: 'Returns the application',
      content: {
        'application/json': {
          example: EXAMPLE_APPLICATIONS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
