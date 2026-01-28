import { Injectable, NotFoundException } from '@nestjs/common';
import { ContactRepository } from '../repositories/contact.repository';
import { ContactEnum } from '@shared/enums';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class ContactService {
  constructor(private readonly _theProjectRepository: ContactRepository) {}
  async getContactsList(type: ContactEnum) {
    const contacts = await this._theProjectRepository.find(type);
    if (!contacts.length)
      throw new NotFoundException(errorNameEnum.COMMENT_NOT_FOUND);
    return { items: contacts };
  }
}
