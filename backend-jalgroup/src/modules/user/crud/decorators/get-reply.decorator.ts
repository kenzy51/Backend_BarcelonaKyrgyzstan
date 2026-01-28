import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuardRedis } from '@src/modules/auth/guards';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
} from '@nestjs/swagger';
import { EXAMPLE_REPLAY_COMMENT_ANSWER } from '@utils/index';
export const ApiReplyComment = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    UseGuards(JwtAuthGuardRedis),
    ApiBearerAuth(),
    ApiOperation({ summary: 'Get user reply comment' }),
    ApiOkResponse({
      description: 'Return reply',
      content: {
        'application/json': {
          example: EXAMPLE_REPLAY_COMMENT_ANSWER,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
