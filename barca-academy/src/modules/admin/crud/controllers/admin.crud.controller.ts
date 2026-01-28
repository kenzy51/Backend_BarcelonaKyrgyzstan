import { Controller } from '@nestjs/common';
import { ApiAdminCrud } from '@src/modules/admin/crud/decorators';
import { AdminCrudService } from '@src/modules/admin/crud/services';

@Controller('admin')
@ApiAdminCrud()
export class AdminCrudController {
  constructor(private readonly _crudService: AdminCrudService) {}
}
