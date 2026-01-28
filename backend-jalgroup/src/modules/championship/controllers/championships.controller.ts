import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiChampionships,
  ApiGetListChampionshipsDecorator,
} from '@modules/championship/decorators';
import { ChampionshipsService } from '@modules/championship/services';
import {
  ListChampionshipsResponseDto,
  ChampionshipsQuery,
} from '@modules/championship/dto/championship.dto';
import { ApiGetChampionshipsIdDecorator } from '@modules/championship/decorators';

@Controller('/championships')
@ApiChampionships()
export class ChampionshipsController {
  constructor(private readonly _championshipService: ChampionshipsService) {}
  @ApiGetListChampionshipsDecorator()
  @Get()
  async listChampionships(
    @Query() query: ChampionshipsQuery,
  ): Promise<ListChampionshipsResponseDto> {
    return this._championshipService.listChampionships(query.skip, query.limit);
  }

  @ApiGetChampionshipsIdDecorator()
  @Get(':id')
  async findChampionshipsById(): Promise<void> {
    return;
  }
}
