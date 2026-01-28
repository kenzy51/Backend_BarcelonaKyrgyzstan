import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TheProjectEntity } from '@src/entities/the-project.entity';
import { TheProjectService } from './services/the-project.service';
import { TheProjectRepository } from './repositories/the-project.repository';
import { TheProjectController } from './controllers/the-project.contorller';

@Module({
  imports: [TypeOrmModule.forFeature([TheProjectEntity])],
  providers: [TheProjectService, TheProjectRepository],
  controllers: [TheProjectController],
})
export class TheProjectModule {}
