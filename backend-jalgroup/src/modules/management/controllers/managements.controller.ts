import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiManagements,
  ApiGetListManagementsDecorator,
  ApiGetManagementsIdDecorator,
} from '@modules/management/decorators';
import { ManagementsService } from '@modules/management/services';
import {
  ListManagementsResponseDto,
  ManagementsQuery,
} from '@modules/management/dto';

@Controller('/managements')
@ApiManagements()
export class ManagementsController {
  constructor(private readonly _managementService: ManagementsService) {}

  @ApiGetListManagementsDecorator()
  @Get()
  async listManagements(
    @Query() query: ManagementsQuery,
  ): Promise<ListManagementsResponseDto> {
    return this._managementService.listManagements(query.skip, query.limit);
  }

  @ApiGetManagementsIdDecorator()
  @Get(':id')
  async findManagementsById(): Promise<void> {
    return;
  }
}
