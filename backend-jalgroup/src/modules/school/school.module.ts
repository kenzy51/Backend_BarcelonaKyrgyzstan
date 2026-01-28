import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SchoolEntity, ServiceItemEntity } from '@src/entities';
import { SchoolsService } from './services';
import { SchoolsRepository } from './repositories';
import { JwtModule } from '@nestjs/jwt';
import { SchoolsController } from '@modules/school/controllers';

@Module({
  imports: [
    TypeOrmModule.forFeature([SchoolEntity, ServiceItemEntity]),
    JwtModule,
  ],
  providers: [SchoolsService, SchoolsRepository],
  controllers: [SchoolsController],
})
export class SchoolsModule {}
