import {
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
} from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
export const ApiDeleteTheProjectDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({ summary: 'Delete The Project' }),
    ApiParam({ name: 'id' }),
    ApiOkResponse({
      description: 'Will return successfule status',
      content: {
        'application/json': {
          example: { successfule: true },
        },
      },
    }),
    ApiNotFoundResponse({
      description: 'Will return if the data was not found in the database',
    }),
    HttpCode(HttpStatus.OK),
  );
