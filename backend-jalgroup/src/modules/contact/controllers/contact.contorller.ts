import { Controller, Get, Param } from '@nestjs/common';
import { ContactService } from '../services/contact.service';
import { ContactTypeParamsDTO } from '../dto/contact.dto';
import { ApiContact } from '../decorators/contact.decorator';
import { ApiGetContactDecorator } from '../decorators/get-contacts.decorator';

@ApiContact()
@Controller('contact')
export class ContactController {
  constructor(private readonly _theProjectService: ContactService) {}

  @Get('list/:type')
  @ApiGetContactDecorator()
  getContacts(@Param() { type }: ContactTypeParamsDTO) {
    return this._theProjectService.getContactsList(type);
  }
}
