import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiOkResponse,
  ApiOperation,
} from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_THE_PROJECT } from '@shared/utils';
export const ApiPostTheProjectDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({ summary: 'Create The Project' }),
    ApiOkResponse({
      description: 'Will return the The Project',
      content: {
        'application/json': {
          example: EXAMPLE_THE_PROJECT,
        },
      },
    }),
    ApiConflictResponse({
      description: 'Will return if "The Project" exist in the database"',
      content: {
        'application/json': {
          example: {
            statusCode: 409,
            message: 'Table "The Project" exists in the database',
            error: 'Conflict',
          },
        },
      },
    }),
    ApiBadRequestResponse({
      description: 'Will return if the data was entered incorrectly',
      content: {
        'application/json': {
          example: {
            error: 'Bad Request',
            message: [
              'title should not be empty',
              'title must be a string',
              'description should not be empty',
              'description must be a string',
              'video should not be empty',
              'video must be a URL address',
              'banner must be a URL address',
              'banner should not be empty',
              'Each item in the array must be a URL address',
              'images must be an array',
            ],
            statusCode: 400,
          },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
