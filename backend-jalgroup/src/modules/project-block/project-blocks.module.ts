import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProjectBlockEntity, ProjectEntity } from '@src/entities';
import { ProjectBlocksService } from './services';
import { ProjectBlocksController } from './controllers';
import { ProjectBlocksRepository } from './repositories';

@Module({
  imports: [TypeOrmModule.forFeature([ProjectEntity, ProjectBlockEntity])],
  providers: [ProjectBlocksService, ProjectBlocksRepository],
  controllers: [ProjectBlocksController],
})
export class ProjectBlocksModule {}
