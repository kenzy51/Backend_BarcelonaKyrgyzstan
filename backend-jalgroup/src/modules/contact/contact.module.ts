import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ContactEntity } from '@src/entities';
import { ContactController } from './controllers/contact.contorller';
import { ContactService } from './services/contact.service';
import { ContactRepository } from './repositories/contact.repository';

@Module({
  imports: [TypeOrmModule.forFeature([ContactEntity])],
  providers: [ContactService, ContactRepository],
  controllers: [ContactController],
})
export class ContactModule {}
