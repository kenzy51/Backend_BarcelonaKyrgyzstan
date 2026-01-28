import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FinreportEntity } from '@src/entities';
import { FinreportsService } from './services';
import { FinreportsRepository } from './repositories';
import { FinreportsController } from '@modules/finreport/controllers';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [TypeOrmModule.forFeature([FinreportEntity]), JwtModule],
  providers: [FinreportsService, FinreportsRepository],
  controllers: [FinreportsController],
})
export class FinreportsModule {}
