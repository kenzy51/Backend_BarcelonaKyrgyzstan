import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CommentsEntity, ReplyReadEntity } from '@src/entities';
import { CommentsService } from './services';
import { CommentsRepository } from './repositories';
import { CommentsController } from './controllers/comments.controller';
import { JwtModule } from '@nestjs/jwt';
import { UserModule } from '../user/user.module';
import { NewsModules } from '../news/new.module';
import { CommentMapper } from './mappers/comment.mappper';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CommentsEntity,
      ReplyReadEntity,
      ReplyReadEntity,
    ]),
    UserModule,
    JwtModule,
    NewsModules,
  ],
  providers: [CommentsService, CommentsRepository, CommentMapper],
  controllers: [CommentsController],
  exports: [CommentsRepository],
})
export class CommentsModule {}
