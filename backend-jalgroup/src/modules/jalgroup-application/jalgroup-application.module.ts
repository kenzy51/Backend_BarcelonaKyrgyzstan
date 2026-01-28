import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JalgroupApplicationEntity } from '@src/entities';
import { JalgroupApplicationsService } from './services';
import { JalgroupApplicationsRepository } from './repositories';
import { JwtModule } from '@nestjs/jwt';
import { MailModule } from '@src/modules';
import { JalgroupApplicationsController } from '@modules/jalgroup-application/controllers';

@Module({
  imports: [
    TypeOrmModule.forFeature([JalgroupApplicationEntity]),
    JwtModule,
    MailModule,
  ],
  providers: [JalgroupApplicationsService, JalgroupApplicationsRepository],
  controllers: [JalgroupApplicationsController],
})
export class JalgroupApplicationModule {}
