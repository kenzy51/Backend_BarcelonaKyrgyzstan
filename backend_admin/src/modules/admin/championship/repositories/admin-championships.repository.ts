import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ChampionshipEntity, ServiceItemEntity } from '@src/entities';
import {
  CreateChampionshipsDto,
  ListChampionshipsResponseDto,
  UpdateChampionshipsDto,
} from '@src/modules/admin/championship/dto/admin.championship.dto';
import { AdminBannersRepository } from '@modules/admin/banner/repositories';
import { AdminVideosRepository } from '@modules/admin/video/repositories';
import { VideoDTO } from '@modules/admin/video/dto';
import { omitValue } from '@shared/utils';
@Injectable()
export class AdminChampionshipsRepository {
  constructor(
    @InjectRepository(ChampionshipEntity)
    private readonly _championshipRepository: Repository<ChampionshipEntity>,
    @InjectRepository(ServiceItemEntity)
    private readonly _serviceItemRepository: Repository<ServiceItemEntity>,
    private readonly _adminBannersRepository: AdminBannersRepository,
    private readonly _adminVideosRepository: AdminVideosRepository,
  ) {}

  async findByTitle(title: string): Promise<ChampionshipEntity> {
    return this._championshipRepository.findOneBy({ title: { ru: title } });
  }

  async saveChampionship(
    createChampionshipDto: CreateChampionshipsDto,
    service_items: ServiceItemEntity[],
  ): Promise<ChampionshipEntity> {
    const { videos, ...dto } = createChampionshipDto;

    let videosDTO: VideoDTO | null = null;

    if (createChampionshipDto.videos) {
      const ruVideo = await this._adminVideosRepository.findById(videos.ruId);
      if (!ruVideo) throw new NotFoundException('Video не найдено (ru)');
      const enVideo = await this._adminVideosRepository.findById(videos.enId);
      if (!enVideo) throw new NotFoundException('Video не найдено (en)');
      const kyVideo = await this._adminVideosRepository.findById(videos.kyId);
      if (!kyVideo) throw new NotFoundException('Video не найдено (kg)');
      await Promise.all([ruVideo, enVideo, kyVideo]);
      videosDTO = { ru: ruVideo, en: enVideo, ky: kyVideo };
    }
    return this._championshipRepository.save({
      ...dto,
      videos: videosDTO,
      service_items,
    });
  }

  async updateChampionship(
    id: number,
    updateChampionshipDto: UpdateChampionshipsDto,
    serviceItemsToAdd?: ServiceItemEntity[],
    serviceItemsToRemove?: number[],
  ): Promise<ChampionshipEntity> {
    const { videos, ...dto } = await omitValue(updateChampionshipDto, [
      'service_items_ids',
    ]);
    const data: any = { updatedAt: new Date(), ...dto };
    const championship = await this.findById(id);
    if (serviceItemsToRemove && serviceItemsToRemove.length) {
      championship.service_items = championship.service_items.filter(
        (item) => !serviceItemsToRemove.includes(item.id),
      );
    }
    if (serviceItemsToAdd && serviceItemsToAdd.length) {
      championship.service_items.push(...serviceItemsToAdd);
    }
    Object.assign(championship, data);

    if (videos) {
      const ru = await this._adminVideosRepository.findById(videos.ruId);
      if (!ru) throw new NotFoundException('Video не найдено (ru)');
      const en = await this._adminVideosRepository.findById(videos.enId);
      if (!en) throw new NotFoundException('Video не найдено (en)');
      const ky = await this._adminVideosRepository.findById(videos.kyId);
      if (!ky) throw new NotFoundException('Video не найдено (kg)');
      await Promise.all([ru, en, ky]);
      championship.videos = {
        ru,
        en,
        ky,
      };
    } else {
      championship.videos = null;
    }

    await this._championshipRepository.save(championship);

    return this.findById(id);
  }

  async listChampionship(
    skip: number,
    take: number,
  ): Promise<ListChampionshipsResponseDto> {
    const [championship, amount] =
      await this._championshipRepository.findAndCount({
        skip,
        take,
        order: { createdAt: 'DESC' },
        relations: ['service_items'],
      });
    return {
      amount,
      items: championship,
    };
  }

  async findById(id: number): Promise<ChampionshipEntity> {
    return this._championshipRepository.findOne({
      where: { id },
      relations: ['service_items'],
    });
  }

  async hardDeleteChampionship(id: string): Promise<void> {
    await this._championshipRepository.delete(id);
  }

  async find() {
    return await this._championshipRepository.find();
  }
}
