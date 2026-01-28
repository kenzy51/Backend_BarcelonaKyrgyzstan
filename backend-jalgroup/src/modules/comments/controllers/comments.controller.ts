import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
} from '@nestjs/common';
import { CommentsService } from '../services';
import {
  ApiComments,
  ApiDeleteCommentDecorator,
  ApiGetListChildrenCommentsDecorator,
  ApiGetListCommentsDecorator,
  ApiGetReplyCommentsDecorator,
  ApiPostCreateCommentsDecorator,
  ApiUpdateCommentDecorator,
} from '../decorators';
import { Request } from 'express';
import {
  CommentIdDto,
  CommentsQuery,
  CreateCommentsDto,
  NewsIdDto,
  UpdateCommentDto,
} from '../dto';
import { IsPublic } from '@src/modules/auth/decorators';
import { UserRequest } from '@shared/dto';

@Controller('comments')
@ApiComments()
export class CommentsController {
  constructor(private readonly _commentsService: CommentsService) {}

  @Post()
  @ApiPostCreateCommentsDecorator()
  async createComment(
    @Body() createCommentsDto: CreateCommentsDto,
    @Req() { user }: Request & UserRequest,
  ) {
    return this._commentsService.createComment(createCommentsDto, user);
  }

  @Get(':newsId')
  @ApiGetListCommentsDecorator()
  @IsPublic()
  public async getComments(
    @Param() { newsId }: NewsIdDto,
    @Query() query: CommentsQuery,
  ) {
    return this._commentsService.listComments(newsId, query.skip, query.limit);
  }

  @Get('getchildren/:commentId')
  @ApiGetListChildrenCommentsDecorator()
  @IsPublic()
  public async getChildrenComments(
    @Param() { commentId }: CommentIdDto,
    @Query() query: CommentsQuery,
  ) {
    return this._commentsService.listChildrenComments(
      commentId,
      query.skip,
      query.limit,
    );
  }

  @Get('getreply/:commentId')
  @ApiGetReplyCommentsDecorator()
  public async getReplyComment(@Param() { commentId }: CommentIdDto) {
    return this._commentsService.getReplyComment(commentId);
  }

  @Patch(':commentId')
  @ApiUpdateCommentDecorator()
  public async updateComment(
    @Param() { commentId }: CommentIdDto,
    @Body() updateDto: UpdateCommentDto,
    @Req() { user }: Request & UserRequest,
  ) {
    return this._commentsService.udpateComment(commentId, updateDto, user);
  }

  @Delete(':commentId')
  @ApiDeleteCommentDecorator()
  public async removeComment(
    @Param() { commentId }: CommentIdDto,
    @Req() { user }: Request & UserRequest,
  ) {
    return this._commentsService.removeComment(commentId, user);
  }
}
