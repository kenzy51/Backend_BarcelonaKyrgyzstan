import {
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
} from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_THE_PROJECT } from '@shared/utils';
export const ApiPutTheProjectDecorator = (): ReturnType<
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
    ApiNotFoundResponse({
      description: 'Will return if the updated object is not found',
      content: {
        'application/json': {
          example: {
            statusCode: 404,
            message: 'Table "The Project" with id: 2 not found',
            error: 'Not Found',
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
              'id must be a number string',
              'title must be a string',
              'description must be a string',
              'video must be a URL address',
              'banner must be a URL address',
              'images items must be a URL address',
              'images must be an array',
            ],
            statusCode: 400,
          },
        },
      },
    }),
    ApiNotFoundResponse({
      content: {
        'application/json': {
          example: {
            statusCode: 404,
            message: 'Table "The Project" with id: 2 not found',
            error: 'Not Found',
          },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
