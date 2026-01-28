import {
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiResponse,
} from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';

export const ApiGoogleAuth = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiParam({
      name: 'token',
      example: 'epifnmewpofwmefr.eqrpqenmroipqerf.qrmqi3pnrm3q',
    }),
    ApiParam({
      name: 'type',
      example: 'Bearer',
    }),
    ApiOperation({ summary: 'Log in using Google OAuth' }),
    ApiResponse({
      description: 'Returned when the credentials are invalid.',
      content: {
        'application/json': {
          example: {
            statusCode: 403,
            message: 'Invalid access token',
            error: 'Forbidden',
          },
        },
      },
    }),
    ApiOkResponse({
      description: 'Returned when the credentials are valid.',
      content: {
        'application/json': {
          example: {
            accessToken: 'nyarlathotep.sgfbgerwqf.fdwadvfw',
          },
        },
        cookies: {
          example: {
            RTSecure: 'sadsdas.sadasdsd.asdasd',
          },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );

export const ApiFacebookAuth = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiParam({
      name: 'token',
      example: 'epifnmewpofwmefr.eqrpqenmroipqerf.qrmqi3pnrm3q',
    }),
    ApiOperation({ summary: 'Log in using Faceebook OAuth' }),
    ApiResponse({
      description: 'Returned when the credentials are invalid.',
      content: {
        'application/json': {
          example: {
            statusCode: 403,
            message: 'Invalid access token',
            error: 'Forbidden',
          },
        },
      },
    }),
    ApiOkResponse({
      description: 'Returned when the credentials are valid.',
      content: {
        'application/json': {
          example: {
            accessToken: 'nyarlathotep.sgfbgerwqf.fdwadvfw',
          },
        },
        cookies: {
          example: {
            RTSecure: 'sadsdas.sadasdsd.asdasd',
          },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
