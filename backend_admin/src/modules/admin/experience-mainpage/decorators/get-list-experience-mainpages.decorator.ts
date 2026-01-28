import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_EXPERIENCE_MAINPAGES } from '@shared/utils';
export const ApiGetListExperienceMainpagesDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiOperation({
      summary: 'Find list of Experience Mainpages',
    }),
    ApiOkResponse({
      description: 'Returns the Experience Mainpages',
      content: {
        'application/json': {
          example: [EXAMPLE_EXPERIENCE_MAINPAGES],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
