import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { InfoPageEntity } from '@src/entities';
import {
  CreateInfoPagesDto,
  ListInfoPagesResponseDto,
  UpdateInfoPagesDto,
} from '@src/modules/admin/info-page/dto/admin.info-page.dto';
import { InfoPageTypes, InfoPageViewTypes } from '@shared/enums';

@Injectable()
export class AdminInfoPagesRepository {
  constructor(
    @InjectRepository(InfoPageEntity)
    private readonly _infoPageRepository: Repository<InfoPageEntity>,
  ) {}

  async findByTitle(title: string): Promise<InfoPageEntity> {
    return this._infoPageRepository.findOneBy({ title: { ru: title } });
  }

  async saveInfoPage(
    createInfoPageDto: CreateInfoPagesDto,
  ): Promise<InfoPageEntity> {
    return this._infoPageRepository.save({
      ...createInfoPageDto,
    });
  }

  async updateInfoPage(
    id: number,
    updateInfoPageDto: UpdateInfoPagesDto,
  ): Promise<InfoPageEntity> {
    const data: any = { updatedAt: new Date(), ...updateInfoPageDto };
    await this._infoPageRepository.update(id, {
      ...data,
    });
    return this.findById(id);
  }

  async listInfoPage(
    skip: number,
    take: number,
    info_page_type: InfoPageTypes,
    view_type?: InfoPageViewTypes,
    title?: string,
  ): Promise<ListInfoPagesResponseDto> {
    const builder = this._infoPageRepository.createQueryBuilder('infoPage');

    if (title) {
      const regex = new RegExp(
        title.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&'),
        'i',
      );
      builder.andWhere("LOWER(infoPage.title ->> 'ru') ~ :regex", {
        regex: regex.source.toLowerCase(),
      });
    }
    if (view_type) {
      builder.andWhere({ view_type });
    }
    const [infoPage, amount] = await builder
      .andWhere({ info_page_type })
      .leftJoinAndSelect('infoPage.question_answers', 'question-answer')
      .skip(skip)
      .take(take)
      .orderBy('infoPage.createdAt', 'DESC')
      .getManyAndCount();
    return {
      amount,
      items: infoPage,
    };
  }

  async findById(id: number): Promise<InfoPageEntity> {
    return this._infoPageRepository.findOneBy({ id });
  }

  async hardDeleteInfoPage(id: string): Promise<void> {
    await this._infoPageRepository.delete(id);
  }
}
