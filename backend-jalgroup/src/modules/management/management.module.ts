import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ManagementEntity } from '@src/entities/management.entity';
import { ManagementsService } from './services';
import { ManagementsController } from './controllers';
import { ManagementsRepository } from './repositories';

@Module({
  imports: [TypeOrmModule.forFeature([ManagementEntity])],
  providers: [ManagementsService, ManagementsRepository],
  controllers: [ManagementsController],
})
export class ManagementModule {}
