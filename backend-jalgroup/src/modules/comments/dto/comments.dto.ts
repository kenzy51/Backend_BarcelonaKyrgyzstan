import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { CommentsEntity } from '@src/entities';
import { Transform } from 'class-transformer';
import { UUID } from 'crypto';
import { PaginationQuery } from '@shared/dto';
import { NewsTypes } from '@shared/enums';

export class CreateCommentsDto {
  @IsNotEmpty()
  @ApiProperty({ example: 'string' })
  @IsUUID()
  newsId: UUID;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'Product desc 1' })
  text: string;

  @IsNumber()
  @ApiProperty({ example: 1 })
  @IsOptional()
  parentCommentId: number;
}

export class UpdateCommentDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'Product desc 1' })
  text: string;
}

export class CommentsQuery extends PaginationQuery {}

export class NewsIdDto {
  @IsNotEmpty()
  @IsUUID()
  newsId: UUID;
}

export class CommentIdDto {
  @IsNotEmpty()
  @IsNumber()
  @Transform(({ value }) => +value)
  commentId: number;
}

export class CommentAndChildrenDto extends CommentsEntity {
  childrenCount: number;
}

export class ListCommentsResponseDto {
  @ApiProperty()
  items: CommentAndChildrenDto[];

  @ApiProperty()
  amount: number;
}

export class MetaReplyDto {
  replyCount: {
    up: number;
    down: number;
  };
  commentCount: {
    up: number;
    down: number;
  };
  news: {
    id: string;
    type: NewsTypes;
  };
}
