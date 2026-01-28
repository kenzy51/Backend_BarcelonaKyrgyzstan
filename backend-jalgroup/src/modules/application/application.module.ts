import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ApplicationEntity } from '@src/entities';
import { ApplicationsService } from './services';
import { ApplicationsRepository } from './repositories';
import { ApplicationsController } from '@modules/application/controllers';
import { JwtModule } from '@nestjs/jwt';
import { MailModule } from '@src/modules';

@Module({
  imports: [
    TypeOrmModule.forFeature([ApplicationEntity]),
    JwtModule,
    MailModule,
  ],
  providers: [ApplicationsService, ApplicationsRepository],
  controllers: [ApplicationsController],
})
export class ApplicationsModule {}
