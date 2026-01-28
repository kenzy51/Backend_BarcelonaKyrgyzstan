import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_EXPERIENCE_MAINPAGES } from '@shared/utils';
import { ExperienceMainpagesInterceptor } from '@src/modules/admin/experience-mainpage/interceptors';
export const ApiGetExperienceMainpageIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(ExperienceMainpagesInterceptor),
    ApiOperation({
      summary: 'Find the Experience Mainpage by Id',
    }),
    ApiOkResponse({
      description: 'Returns the Experience Mainpages',
      content: {
        'application/json': {
          example: EXAMPLE_EXPERIENCE_MAINPAGES,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
