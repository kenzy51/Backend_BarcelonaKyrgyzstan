import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuardRedis } from '@src/modules/auth/guards';
import { ApiBearerAuth, ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { EXAMPLE_REPLAY_COMMENT_ANSWER } from '@utils/index';
export const ApiReadAllReplyComment = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    UseGuards(JwtAuthGuardRedis),
    ApiBearerAuth(),
    ApiOperation({ summary: 'Read all comments reply' }),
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
