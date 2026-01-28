import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CommentsRepository } from '../repositories';
import {
  CommentAndChildrenDto,
  CreateCommentsDto,
  ListCommentsResponseDto,
  MetaReplyDto,
  UpdateCommentDto,
} from '../dto';
import { IAccessPayload } from '@src/modules/auth/interface';
import { UserRepository } from '@src/modules/user/repositories';
import { NewsRepository } from '@src/modules/news/repositories';
import { CommentMapper } from '../mappers';
import { CommentsEntity, UserEntity } from '@src/entities';
import { UUID } from 'crypto';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class CommentsService {
  constructor(
    private readonly _commentsRepository: CommentsRepository,
    private readonly _newsRepository: NewsRepository,
    private readonly _userRepository: UserRepository,
    private readonly _commentMapper: CommentMapper,
  ) {}

  async createComment(
    createCommentsDto: CreateCommentsDto,
    userPayload: IAccessPayload,
  ) {
    const [author, news, [parent, reply]] = await Promise.all([
      this._userRepository.findById(userPayload.id),
      this._newsRepository.findById(createCommentsDto.newsId),
      this.getCommentParent(createCommentsDto.parentCommentId),
    ]);
    if (!news) throw new NotFoundException(errorNameEnum.NEWS_NOT_FOUND);
    if (parent && parent.news.id !== news.id)
      throw new BadRequestException(errorNameEnum.REPLY_TO_ANOTHER_NEWS);
    return this._commentsRepository.saveComments(
      createCommentsDto,
      author,
      news,
      parent,
      reply,
    );
  }

  async listComments(
    newsId: UUID,
    skip = 0,
    take = 10,
  ): Promise<ListCommentsResponseDto> {
    const { items, amount } = await this._commentsRepository.listComments(
      skip,
      take,
      newsId,
    );
    const commnets: CommentAndChildrenDto[] =
      await this._commentMapper.addChildrenAmount(items, (id) => {
        //TODO: dont use async method from repository
        return this._commentsRepository.getCount({
          where: { parent: { id: id } },
        });
      });
    return { items: commnets, amount };
  }

  async listChildrenComments(commentId: number, skip = 0, take = 10) {
    return this._commentsRepository.listChildrenComments(skip, take, commentId);
  }

  async getReplyComment(commentId: number) {
    const commentReply = await this._commentsRepository.findById(commentId);
    const commentParent = await this._commentsRepository.findById(
      commentReply.parent?.id,
    );
    const news = commentReply.news;
    const replyCount = await this._commentsRepository.getReplayMetaCount(
      commentParent.id,
      commentReply.id,
    );
    const commentCount = await this._commentsRepository.getCommentMetaCount(
      commentParent.id,
      news.id,
    );
    const meta: MetaReplyDto = {
      news: {
        id: news.id,
        type: news.news_type,
      },
      commentCount,
      replyCount,
    };
    await this._commentsRepository.updateReadReplyByCommentId(commentReply.id);
    return {
      items: [commentParent],
      reply: [commentReply],
      meta,
    };
  }

  async udpateComment(
    commentId: number,
    updateDto: UpdateCommentDto,
    user: IAccessPayload,
  ) {
    const comment = await this._commentsRepository.findById(commentId);
    if (comment && comment.author.id !== user.id)
      throw new ForbiddenException(errorNameEnum.DELETING_SOMEONE_ELSE_COMMENT);
    return this._commentsRepository.updateOne(commentId, updateDto);
  }

  async removeComment(commentId: number, user: IAccessPayload) {
    const comment = await this._commentsRepository.findById(commentId);
    if (comment && comment.author.id !== user.id)
      throw new ForbiddenException(errorNameEnum.DELETING_SOMEONE_ELSE_COMMENT);
    return await this._commentsRepository.remove(commentId);
  }

  private async getCommentParent(
    commentId: number,
    reply?: UserEntity,
  ): Promise<[CommentsEntity, UserEntity]> {
    const parent = await this._commentsRepository.findById(commentId);
    if (parent && !reply) reply = parent.author;
    if (parent && parent.parent)
      return this.getCommentParent(parent.parent.id, reply);
    return [parent, reply];
  }
}
