import { Controller, Get, Query } from '@nestjs/common';
import { ApiServices } from '@modules/services/decorators';
import { ServicesService } from '@modules/services/services';
import {
  GetServicesBishkekResponseDto,
  GetServicesJalalAbadResponseDto,
  ServicesQuery,
} from '@modules/services/dto/service.dto';
import { ApiGetServicesDecorator } from '@modules/services/get-services.decorator';

@Controller('/services')
@ApiServices()
export class ServicesController {
  constructor(private readonly _serviceService: ServicesService) {}
  @ApiGetServicesDecorator()
  @Get()
  async getServices(
    @Query() query: ServicesQuery,
  ): Promise<GetServicesBishkekResponseDto | GetServicesJalalAbadResponseDto> {
    return this._serviceService.getServices(query.service_type);
  }
}
