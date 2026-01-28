import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_EXPERIENCE_MAINPAGES } from '@shared/utils';
import { CreateExperienceMainpagesInterceptor } from '@modules/admin/experience-mainpage/interceptors';
export const ApiPostCreateExperienceMainpagesDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateExperienceMainpagesInterceptor),
    ApiOperation({ summary: 'Create Experience Mainpages' }),
    ApiOkResponse({
      description: 'Returns the experience mainpage',
      content: {
        'application/json': {
          example: EXAMPLE_EXPERIENCE_MAINPAGES,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
