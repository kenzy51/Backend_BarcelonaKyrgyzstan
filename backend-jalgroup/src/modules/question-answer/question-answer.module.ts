import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { QuestionAnswerEntity } from '@src/entities';
import { QuestionAnswersService } from './services';
import { QuestionAnswersRepository } from './repositories';
import { QuestionAnswersController } from '@modules/question-answer/controllers';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [TypeOrmModule.forFeature([QuestionAnswerEntity]), JwtModule],
  providers: [QuestionAnswersService, QuestionAnswersRepository],
  controllers: [QuestionAnswersController],
})
export class QuestionAnswersModule {}
