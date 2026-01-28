import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthUserGuardRedis } from '@src/modules/auth/guards';
import { ApiBearerAuth, ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { EXAMPLE_USER } from '@shared/utils';
export const ApiGetProfile = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    UseGuards(JwtAuthUserGuardRedis),
    ApiBearerAuth(),
    ApiOperation({ summary: 'Find currently logged in user' }),
    ApiOkResponse({
      description: 'Returns the user',
      content: {
        'application/json': {
          example: EXAMPLE_USER,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
