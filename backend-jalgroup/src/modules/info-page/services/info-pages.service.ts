import { Injectable } from '@nestjs/common';
import { InfoPagesRepository } from '@modules/info-page/repositories';
import { ListInfoPagesResponseDto } from '@modules/info-page/dto/info-page.dto';
import { InfoPageTypes, InfoPageViewTypes } from '@shared/enums';

@Injectable()
export class InfoPagesService {
  constructor(private readonly _infoPagesRepository: InfoPagesRepository) {}

  async listInfoPages(
    skip = 0,
    take = 10,
    type: InfoPageTypes = InfoPageTypes.faq,
    view: InfoPageViewTypes = InfoPageViewTypes.barca_experience,
  ): Promise<ListInfoPagesResponseDto> {
    return this._infoPagesRepository.listInfoPage(skip, take, type, view);
  }
}
