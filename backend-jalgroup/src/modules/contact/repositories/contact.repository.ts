import { InjectRepository } from '@nestjs/typeorm';
import { ContactEntity } from '@src/entities';
import { Repository } from 'typeorm';
import { ContactEnum } from '@shared/enums';

export class ContactRepository {
  constructor(
    @InjectRepository(ContactEntity)
    private readonly _theProjectEntity: Repository<ContactEntity>,
  ) {}
  async find(type: ContactEnum) {
    return await this._theProjectEntity.find({ where: { type } });
  }
}
