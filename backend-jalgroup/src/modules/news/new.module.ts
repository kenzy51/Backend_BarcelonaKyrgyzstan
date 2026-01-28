import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NewsEntity } from '@src/entities';
import { NewsService } from './services';
import { NewsRepository } from './repositories';
import { NewsController } from './controllers';

@Module({
  imports: [TypeOrmModule.forFeature([NewsEntity])],
  providers: [NewsService, NewsRepository],
  controllers: [NewsController],
  exports: [NewsRepository],
})
export class NewsModules {}
