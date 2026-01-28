import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InfoPageEntity, QuestionAnswerEntity } from '@src/entities';
import { InfoPagesService } from './services';
import { InfoPagesRepository } from './repositories';
import { InfoPagesController } from '@modules/info-page/controllers';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    TypeOrmModule.forFeature([InfoPageEntity, QuestionAnswerEntity]),
    JwtModule,
  ],
  providers: [InfoPagesService, InfoPagesRepository],
  controllers: [InfoPagesController],
})
export class InfoPagesModule {}
