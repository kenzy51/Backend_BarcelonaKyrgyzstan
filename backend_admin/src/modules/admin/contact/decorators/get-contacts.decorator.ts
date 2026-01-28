import {
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
} from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_CONTACT } from '@shared/utils';
export const ApiGetContactDecorator = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiOperation({ summary: 'Update Contact' }),
    ApiOkResponse({
      description: 'Will return the Contact',
      content: {
        'application/json': {
          example: { items: [EXAMPLE_CONTACT], amount: 1 },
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
            message: 'Tables "Contact" not found',
            error: 'Not Found',
          },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
