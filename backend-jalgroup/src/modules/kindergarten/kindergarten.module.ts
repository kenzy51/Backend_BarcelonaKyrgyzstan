import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { KindergartenEntity } from '@src/entities';
import { KindergartensService } from './services';
import { KindergartensRepository } from './repositories';
import { KindergartensController } from '@modules/kindergarten/controllers';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [TypeOrmModule.forFeature([KindergartenEntity]), JwtModule],
  providers: [KindergartensService, KindergartensRepository],
  controllers: [KindergartensController],
})
export class KindergartensModule {}
