import { InjectRepository } from '@nestjs/typeorm';
import { ContactEntity } from '@src/entities';
import { FindOptionsWhere, Repository } from 'typeorm';
import { CreateContactDTO, UpdateContactDTO } from '../dto/contact.dto';

export class AdminContactRepository {
  constructor(
    @InjectRepository(ContactEntity)
    readonly _theProjectEntity: Repository<ContactEntity>,
  ) {}

  async createContact(dto: CreateContactDTO) {
    return this._theProjectEntity.save(dto);
  }

  async updateContact(id: number, dto: UpdateContactDTO) {
    return this._theProjectEntity.update(id, dto);
  }

  async getContact(id: number) {
    return this._theProjectEntity.findOne({ where: { id } });
  }

  async listContacts(
    findParams: FindOptionsWhere<ContactEntity>,
    skip: number,
    take: number,
  ) {
    return await this._theProjectEntity.findAndCount({
      where: findParams,
      skip,
      take,
      order: { createdAt: 'DESC' },
    });
  }

  async removeContact(entities: ContactEntity) {
    return this._theProjectEntity.remove(entities);
  }
}
