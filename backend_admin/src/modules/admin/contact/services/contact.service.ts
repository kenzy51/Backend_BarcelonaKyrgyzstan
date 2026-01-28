import { Injectable, NotFoundException } from '@nestjs/common';
import { AdminContactRepository } from '../repositories/contact.repository';
import {
  ContactTypeParamsDTO,
  CreateContactDTO,
  UpdateContactDTO,
} from '../dto/contact.dto';
import { ContactEnum } from '@shared/enums';

@Injectable()
export class AdminContactService {
  constructor(private readonly _theProjectRepository: AdminContactRepository) {}

  async createContact(dto: CreateContactDTO) {
    return this._theProjectRepository.createContact(dto);
  }

  async updateContact(id: number, dto: UpdateContactDTO) {
    const updateInfo = await this._theProjectRepository.updateContact(id, dto);
    if (!updateInfo.affected)
      throw new NotFoundException(`Table "Contact" with id: ${id} not found`);
    return this._theProjectRepository.getContact(id);
  }

  async getOneContact(id: number) {
    const contact = await this._theProjectRepository.getContact(id);
    if (!contact)
      throw new NotFoundException(`Tables "Contact" with id: ${id} not found`);
    return contact;
  }

  async getContactsList(dto: ContactTypeParamsDTO) {
    const params = {} as { type?: ContactEnum };
    const { skip = 0, limit = 10, type } = dto;
    if (type) params.type = type;
    const [contact, amount] = await this._theProjectRepository.listContacts(
      params,
      skip,
      limit,
    );
    return { items: contact, amount };
  }

  async removeContact(id: number) {
    const currentContact = await this._theProjectRepository.getContact(id);
    if (!currentContact)
      throw new NotFoundException(`Table "Contact" with id: ${id} not found`);
    await this._theProjectRepository.removeContact(currentContact);
    return { successfule: true };
  }
}
