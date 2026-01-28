import {
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
} from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_THE_PROJECT } from '@shared/utils';
export const ApiGetTheProjectDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({ summary: 'Update The Project' }),
    ApiOkResponse({
      description: 'Will return the The Project',
      content: {
        'application/json': {
          example: EXAMPLE_THE_PROJECT,
        },
      },
    }),
    ApiBadRequestResponse({
      description: 'Will return if the data was entered incorrectly',
      content: {
        'application/json': {
          example: {
            error: 'Bad Request',
            message: ['id must be a number string'],
            statusCode: 400,
          },
        },
      },
    }),
    ApiNotFoundResponse({
      description: 'Will return if the data was not found in the database',
      content: {
        'application/json': {
          example: {
            statusCode: 404,
            message: 'Tables "The Project" not found',
            error: 'Not Found',
          },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
