import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VacancyEntity, VacancyReplyEntity } from '@src/entities';
import { VacancyRepliesService } from './services';
import { VacancyRepliesRepository } from './repositories';
import { JwtModule } from '@nestjs/jwt';
import { MailModule, VacanciesModule } from '@src/modules';
import { VacancyRepliesController } from '@modules/vacancy-reply/controllers';
import { MinioModule } from '../minio/minio.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([VacancyReplyEntity, VacancyEntity]),
    JwtModule,
    MailModule,
    VacanciesModule,
    MinioModule,
  ],
  providers: [VacancyRepliesService, VacancyRepliesRepository],
  controllers: [VacancyRepliesController],
  exports: [VacancyRepliesRepository],
})
export class VacancyReplyModule {}
