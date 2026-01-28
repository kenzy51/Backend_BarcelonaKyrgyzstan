import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChampionshipEntity } from '@src/entities';
import { ChampionshipsService } from './services';
import { ChampionshipsRepository } from './repositories';
import { ChampionshipsController } from '@modules/championship/controllers';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [TypeOrmModule.forFeature([ChampionshipEntity]), JwtModule],
  providers: [ChampionshipsService, ChampionshipsRepository],
  controllers: [ChampionshipsController],
})
export class ChampionshipsModule {}
