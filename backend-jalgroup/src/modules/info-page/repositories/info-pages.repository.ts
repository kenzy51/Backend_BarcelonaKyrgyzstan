import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { InfoPageEntity } from '@src/entities';
import { ListInfoPagesResponseDto } from '@src/modules/info-page/dto/info-page.dto';
import { InfoPageTypes, InfoPageViewTypes } from '@shared/enums';

@Injectable()
export class InfoPagesRepository {
  constructor(
    @InjectRepository(InfoPageEntity)
    private readonly _infoPageRepository: Repository<InfoPageEntity>,
  ) {}

  async listInfoPage(
    skip: number,
    take: number,
    info_page_type: InfoPageTypes,
    view_type: InfoPageViewTypes,
  ): Promise<ListInfoPagesResponseDto> {
    const [infoPage, amount] = await this._infoPageRepository.findAndCount({
      skip,
      take,
      where: { info_page_type, view_type },
      relations: ['question_answers'],
    });
    return {
      amount,
      items: infoPage,
    };
  }

  async findById(id: number): Promise<InfoPageEntity> {
    return this._infoPageRepository.findOne({
      where: { id },
      relations: ['question_answers'],
    });
  }
}
