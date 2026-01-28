import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuardRedis } from '@src/modules/auth/guards';
import { ApiBearerAuth, ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { EXAMPLE_USER } from '@shared/utils';
export const ApiPatchProfile = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    UseGuards(JwtAuthGuardRedis),
    ApiBearerAuth(),
    ApiOperation({ summary: 'Patch currently logged in user' }),
    ApiOkResponse({
      description: 'Returns the update user',
      content: {
        'application/json': {
          example: EXAMPLE_USER,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
