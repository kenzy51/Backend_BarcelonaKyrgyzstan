import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_EXPERIENCE_MAINPAGES } from '@shared/utils';
import { UpdateExperienceMainpagesInterceptor } from '@src/modules/admin/experience-mainpage/interceptors';
export const ApiPutUpdateExperienceMainpagesDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateExperienceMainpagesInterceptor),
    ApiOperation({ summary: 'Update Experience Mainpages' }),
    ApiOkResponse({
      description: 'Returns the experience mainpages',
      content: {
        'application/json': {
          example: EXAMPLE_EXPERIENCE_MAINPAGES,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
