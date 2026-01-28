import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SchoolManagementsService } from './services';
import { SchoolManagementsController } from './controllers';
import { SchoolManagementsRepository } from './repositories';
import { SchoolManagementEntity } from '@src/entities';

@Module({
  imports: [TypeOrmModule.forFeature([SchoolManagementEntity])],
  providers: [SchoolManagementsService, SchoolManagementsRepository],
  controllers: [SchoolManagementsController],
})
export class SchoolManagementModule {}
