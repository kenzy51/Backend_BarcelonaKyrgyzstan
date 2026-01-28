import {
  BadRequestException,
  ConflictException,
  HttpException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  ReplyReadEntity,
  UserEntity,
  UserVerificationEntity,
} from '@src/entities';
import { Repository, Not } from 'typeorm';
import { CreateUser } from '../auth/types';
import { UUID } from 'crypto';
import { UpdateUserDto } from '../crud/dto';
import { AuthProvider } from '@constants/auth.constants';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class UserRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly _userRepository: Repository<UserEntity>,
    @InjectRepository(UserVerificationEntity)
    private readonly _verificationRepository: Repository<UserVerificationEntity>,
    @InjectRepository(ReplyReadEntity)
    private readonly _reaplyReadRepository: Repository<ReplyReadEntity>,
  ) {}

  async createVerification(
    user: UserEntity,
    verifiedEmail = false,
  ): Promise<UserVerificationEntity> {
    const verificationBody = {
      verifiedEmail,
      registered: verifiedEmail,
      user,
    };
    return this._verificationRepository.save(verificationBody);
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    return this._userRepository.findOneBy({ email });
  }

  async findByEmailOrSocialId(
    email: string,
    social_id: string,
    provider: AuthProvider,
  ): Promise<UserEntity | null> {
    switch (provider) {
      case AuthProvider.google:
        return this._userRepository.findOneBy([
          { email },
          { gg_id: social_id },
        ]);
      case AuthProvider.facebook:
        return this._userRepository.findOneBy([
          { email },
          { fb_id: social_id },
        ]);
      case AuthProvider.yandex:
        return this._userRepository.findOneBy([{ email }, { y_id: social_id }]);
    }
  }

  async findById(id: number): Promise<UserEntity> {
    return this._userRepository.findOneBy({ id });
  }

  async creteUser(createDate: CreateUser) {
    return await this._userRepository.save(createDate);
  }

  async update(
    id: number,
    partialEntity: UpdateUserDto | Partial<UserEntity>,
  ): Promise<UserEntity> {
    const user = await this.findById(id);
    if (!user) throw new BadRequestException(errorNameEnum.USER_NOT_FOUND);

    if (partialEntity.phone) {
      const existedUser = await this._userRepository.findOne({
        where: { phone: partialEntity.phone, id: Not(id) },
      });
      if (existedUser) throw new ConflictException(errorNameEnum.PHONE_EXIST);
    }

    const updateUser = { ...user, ...partialEntity };

    await this._userRepository.save(updateUser);
    return this.findById(id);
  }

  async findByResetToken(resetToken: string): Promise<UserEntity | null> {
    return await this._userRepository.findOne({
      where: { verification: { passwordVerificationCode: resetToken } },
      relations: ['verification'],
    });
  }

  async getReplay(userId: number, skip: number, take: number) {
    const SQL = 'comment.reply.id = :userId';
    const builder = this._reaplyReadRepository
      .createQueryBuilder('reply-read')
      .leftJoinAndSelect('reply-read.comment', 'comment')
      .leftJoinAndSelect('comment.author', 'author')
      .leftJoinAndSelect('comment.news', 'news')
      .leftJoin('comment.reply', 'reply')
      .orderBy('reply-read.createdAt', 'DESC')
      .where(SQL, {
        userId,
      })
      .skip(skip)
      .take(take);
    const [items, amount] = await builder.getManyAndCount();
    const unread = await builder.where(`${SQL} AND read = false`).getCount();
    return { items, amount, unread };
  }

  async readAllReply(userId: number) {
    const repls = await this._reaplyReadRepository.find({
      where: {
        comment: {
          author: {
            id: userId,
          },
        },
        read: false,
      },
    });
    const replIdsForUpdate = repls.map((el) => el.id);
    if (replIdsForUpdate.length) {
      await this._reaplyReadRepository.update(replIdsForUpdate, { read: true });
    }
  }

  async isLastCommentOlderThanOneMinute(
    newsId: UUID,
    userId: number,
  ): Promise<void> {
    const user = await this._userRepository.findOne({
      relations: ['comments'],
      where: { id: userId, comments: { news: { id: newsId } } },
      order: { comments: { createdAt: 'DESC' } },
    });
    if (!user) return;
    const lastComment = user.comments.at(0);
    const HALF_MINUTE = 30000;
    const timeSinceLastRefresh =
      Date.now() - lastComment.createdAt?.getTime() ?? 0;
    if (timeSinceLastRefresh < HALF_MINUTE) {
      const time = Math.round((HALF_MINUTE / 2 - timeSinceLastRefresh) / 1000);
      throw new HttpException(
        { name: errorNameEnum.MANY_COMMENT_REQUESTS, info: time },
        429,
      );
    }
  }

  async remove(user: UserEntity) {
    this._userRepository.remove(user);
  }

  async expireUserRegistration(): Promise<UserEntity[]> {
    try {
      return this._userRepository
        .createQueryBuilder('users')
        .leftJoin('users.verification', 'users.verification')
        .where('users.destructAt < :currentDate', {
          currentDate: new Date(),
        })
        .getMany();
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }
}
