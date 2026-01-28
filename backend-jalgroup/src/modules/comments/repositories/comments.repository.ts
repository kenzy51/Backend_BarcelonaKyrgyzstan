import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  CommentsEntity,
  NewsEntity,
  ReplyReadEntity,
  UserEntity,
} from '@src/entities';
import { omit } from 'lodash';
import { FindManyOptions, Repository } from 'typeorm';
import { CreateCommentsDto, UpdateCommentDto } from '../dto';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class CommentsRepository {
  constructor(
    @InjectRepository(CommentsEntity)
    private readonly _commentsRepository: Repository<CommentsEntity>,
    @InjectRepository(ReplyReadEntity)
    private readonly _replyRepository: Repository<ReplyReadEntity>,
  ) {}

  async saveComments(
    createCommentDto: CreateCommentsDto,
    author: UserEntity,
    news: NewsEntity,
    parent: CommentsEntity,
    reply: UserEntity,
  ): Promise<CommentsEntity> {
    const createComment = omit(createCommentDto, [
      'userPayload',
      'newsId',
      'parentCommentId',
    ]);
    const { id } = await this._commentsRepository.save({
      ...createComment,
      author,
      news,
      parent,
      reply,
    });
    const comment = await this.findById(id);
    if (reply) await this._replyRepository.save({ comment, read: false });
    return comment;
  }

  async findById(id: number): Promise<CommentsEntity | null> {
    return this._commentsRepository
      .findOne({ where: { id }, relations: ['parent', 'news', 'reply'] })
      .then((item) => (item?.id === id ? item : null));
  }

  async listComments(
    skip: number,
    take: number,
    news: string,
  ): Promise<{ items: CommentsEntity[]; amount: number }> {
    const answer = await this._commentsRepository
      .createQueryBuilder('comments')
      .leftJoin('comments.news', 'news')
      .leftJoin('comments.reply', 'reply')
      .leftJoin('comments.parent', 'parent')
      .leftJoinAndSelect('comments.author', 'author')
      .where('parent IS NULL')
      .andWhere('news.id = :newsId', { newsId: news })
      .orderBy('comments.createdAt', 'DESC')
      .skip(skip)
      .take(take)
      .getManyAndCount();
    if (take === 0) {
      answer.splice(0, 1, []);
    }
    const [items, amount] = answer;
    return { items, amount };
  }

  async listChildrenComments(skip: number, take: number, comment: number) {
    const answer = await this._commentsRepository.findAndCount({
      where: { parent: { id: comment } },
      relations: ['author', 'reply'],
      order: { id: 'asc' },
      skip,
      take,
    });
    if (take === 0) {
      answer.splice(0, 1, []);
    }
    const [items, amount] = answer;
    return { items, amount };
  }

  async getCount(option: FindManyOptions<CommentsEntity>) {
    return this._commentsRepository.count(option);
  }

  async updateOne(id: number, updateCommentDto: UpdateCommentDto) {
    await this._commentsRepository.update(id, {
      ...updateCommentDto,
      isEdited: true,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async getReplayMetaCount(parentId: number, replyId: number) {
    const up = await this._commentsRepository
      .createQueryBuilder('comment')
      .where('comment.parent = :parentId AND comment.id < :replyId', {
        parentId,
        replyId,
      })
      .getCount();

    const down = await this._commentsRepository
      .createQueryBuilder('comment')
      .where('comment.parent = :parentId AND comment.id > :replyId', {
        parentId,
        replyId,
      })
      .getCount();
    return { up, down };
  }

  async getCommentMetaCount(commentId: number, newsId: string) {
    const up = await this._commentsRepository
      .createQueryBuilder('comment')
      .where(
        'comment.news.id = :newsId AND comment.parent IS NULL AND comment.id > :commentId',
        {
          commentId,
          newsId,
        },
      )
      .getCount();
    const down = await this._commentsRepository
      .createQueryBuilder('comment')
      .where(
        'comment.news.id = :newsId AND comment.parent IS NULL AND comment.id < :commentId',
        {
          commentId,
          newsId,
        },
      )
      .getCount();

    return { up, down };
  }

  async updateReadReplyByCommentId(commentId: number) {
    await this._replyRepository.update(
      {
        comment: { id: commentId },
        read: false,
      },
      {
        read: true,
      },
    );
  }

  async remove(id: number) {
    const comment = await this.findById(id);
    if (!comment) throw new NotFoundException(errorNameEnum.COMMENT_NOT_FOUND);
    await this._commentsRepository.remove(comment);
    return {
      message: 'Comment Deleted Successfully.',
    };
  }
}
