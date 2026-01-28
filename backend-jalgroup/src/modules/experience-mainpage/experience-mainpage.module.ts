import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExperienceMainpageEntity } from '@src/entities';
import { ExperienceMainpagesService } from './services';
import { ExperienceMainpagesRepository } from './repositories';
import { ExperienceMainpagesController } from '@modules/experience-mainpage/controllers';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [TypeOrmModule.forFeature([ExperienceMainpageEntity]), JwtModule],
  providers: [ExperienceMainpagesService, ExperienceMainpagesRepository],
  controllers: [ExperienceMainpagesController],
})
export class ExperienceMainpagesModule {}
