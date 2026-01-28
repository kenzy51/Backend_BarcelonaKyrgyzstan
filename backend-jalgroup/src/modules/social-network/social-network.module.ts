import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SocialNetworkEntity } from '@src/entities';
import { SocialNetworksService } from './services';
import { SocialNetworksRepository } from './repositories';
import { SocialNetworksController } from '@modules/social-network/controllers';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [TypeOrmModule.forFeature([SocialNetworkEntity]), JwtModule],
  providers: [SocialNetworksService, SocialNetworksRepository],
  controllers: [SocialNetworksController],
})
export class SocialNetworksModule {}
