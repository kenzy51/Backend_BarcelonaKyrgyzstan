import { Injectable } from '@nestjs/common';
import { AdminInfoPagesRepository } from '@modules/admin/info-page/repositories';
import {
  CreateInfoPagesDto,
  ListInfoPagesResponseDto,
  UpdateInfoPagesDto,
} from '@modules/admin/info-page/dto/admin.info-page.dto';
import { InfoPageEntity } from '@src/entities';
import { InfoPageTypes, InfoPageViewTypes } from '@shared/enums';
import { MinioSevrice } from '@src/modules/core/minio/minio.service';

@Injectable()
export class AdminInfoPagesService {
  constructor(
    private readonly _adminInfoPagesRepository: AdminInfoPagesRepository,
    private readonly _adminMinioService: MinioSevrice,
  ) {}

  async createInfoPages(
    createInfoPagesDto: CreateInfoPagesDto,
  ): Promise<InfoPageEntity> {
    return this._adminInfoPagesRepository.saveInfoPage(createInfoPagesDto);
  }

  async updateInfoPages(
    updateInfoPagesDto: UpdateInfoPagesDto,
    id: number,
  ): Promise<InfoPageEntity> {
    const infoPage = await this._adminInfoPagesRepository.findById(id);
    const updateInfoPage = await this._adminInfoPagesRepository.updateInfoPage(
      id,
      updateInfoPagesDto,
    );
    if (updateInfoPagesDto.images) {
      const diff = infoPage.images.filter(
        (item) => !updateInfoPagesDto.images.includes(item),
      );
      await this._adminMinioService.deleteFilesByLink(diff);
    }
    return updateInfoPage;
  }

  async listInfoPages(
    skip: number = 0,
    take: number = 10,
    type: InfoPageTypes = InfoPageTypes.faq,
    view: InfoPageViewTypes,
    title?: string,
  ): Promise<ListInfoPagesResponseDto> {
    return this._adminInfoPagesRepository.listInfoPage(
      skip,
      take,
      type,
      view,
      title,
    );
  }

  async hardDeleteInfoPage(id: string): Promise<void> {
    const infoPage = await this._adminInfoPagesRepository.findById(Number(id));
    await this._adminInfoPagesRepository.hardDeleteInfoPage(id);
    await this._adminMinioService.deleteFilesByLink(infoPage.images);
  }
}
