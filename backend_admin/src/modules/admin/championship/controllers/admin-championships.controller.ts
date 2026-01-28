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
import {
  ApiAdminChampionships,
  ApiGetListChampionshipsDecorator,
  ApiGetChampionshipIdDecorator,
  ApiPostCreateChampionshipsDecorator,
  ApiPutUpdateChampionshipsDecorator,
  ApiDeleteHardChampionshipDecorator,
} from '@modules/admin/championship/decorators';
import { AdminChampionshipsService } from '@modules/admin/championship/services';
import {
  CreateChampionshipsDto,
  ListChampionshipsResponseDto,
  ChampionshipsQuery,
  UpdateChampionshipsDto,
} from '@modules/admin/championship/dto/admin.championship.dto';
import { ChampionshipEntity } from '@src/entities';

@Controller('admin/championships')
@ApiAdminChampionships()
export class AdminChampionshipsController {
  constructor(
    private readonly _championshipService: AdminChampionshipsService,
  ) {}

  @ApiPostCreateChampionshipsDecorator()
  @Post()
  async createChampionships(
    @Body() createChampionshipsDto: CreateChampionshipsDto,
  ): Promise<ChampionshipEntity> {
    return this._championshipService.createChampionships(
      createChampionshipsDto,
    );
  }

  @ApiPutUpdateChampionshipsDecorator()
  @Put(':id')
  async updateChampionships(
    @Body() updateChampionshipsDto: UpdateChampionshipsDto,
    @Param('id') id: number,
  ): Promise<ChampionshipEntity> {
    return this._championshipService.updateChampionships(
      updateChampionshipsDto,
      id,
    );
  }

  @ApiGetListChampionshipsDecorator()
  @Get()
  async listChampionships(
    @Query() query: ChampionshipsQuery,
  ): Promise<ListChampionshipsResponseDto> {
    return this._championshipService.listChampionships(query.skip, query.limit);
  }

  @ApiGetChampionshipIdDecorator()
  @Get(':id')
  async findProjectsById(): Promise<void> {}

  @ApiDeleteHardChampionshipDecorator()
  @Delete('/delete/:id')
  async hardDeleteChampionship(@Param('id') id: string): Promise<void> {
    return this._championshipService.hardDeleteChampionship(id);
  }
}
