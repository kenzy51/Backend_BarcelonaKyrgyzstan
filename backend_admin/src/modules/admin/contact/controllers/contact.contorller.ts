import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { AdminContactService } from '../services/contact.service';
import {
  CreateContactDTO,
  UpdateContactDTO,
  ContactIdParamsDTO,
  ContactTypeParamsDTO,
} from '../dto/contact.dto';
import { ApiAdminContact } from '../decorators/contact.decorator';
import { ApiPostContactDecorator } from '../decorators/post-contact.decorator';
import { ApiPutContactDecorator } from '../decorators/update-contact.decorator';
import { ApiGetContactDecorator } from '../decorators/get-contacts.decorator';
import { ApiDeleteContactDecorator } from '../decorators/delete-contact.decorator';

@ApiAdminContact()
@Controller('admin/contact')
export class AdminContactController {
  constructor(private readonly _theProjectService: AdminContactService) {}

  @Post()
  @ApiPostContactDecorator()
  createContact(@Body() dto: CreateContactDTO) {
    return this._theProjectService.createContact(dto);
  }

  @Put(':id')
  @ApiPutContactDecorator()
  updateContact(
    @Body() dto: UpdateContactDTO,
    @Param() { id }: ContactIdParamsDTO,
  ) {
    return this._theProjectService.updateContact(Number(id), dto);
  }

  @Get('list')
  @ApiGetContactDecorator()
  getContacts(@Query() dto: ContactTypeParamsDTO) {
    return this._theProjectService.getContactsList(dto);
  }

  @Delete(':id')
  @ApiDeleteContactDecorator()
  removeContact(@Param() { id }: ContactIdParamsDTO) {
    return this._theProjectService.removeContact(Number(id));
  }
}
