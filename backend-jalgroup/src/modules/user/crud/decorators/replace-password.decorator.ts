import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuardRedis } from '@src/modules/auth/guards';
import { ApiBearerAuth, ApiOkResponse, ApiOperation } from '@nestjs/swagger';
export const ApiReplacePassword = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    UseGuards(JwtAuthGuardRedis),
    ApiBearerAuth(),
    ApiOperation({ summary: 'Replace user password' }),
    ApiOkResponse({
      description: 'replace password',
      content: {
        'application/json': {
          example: { status: 'successfully' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
