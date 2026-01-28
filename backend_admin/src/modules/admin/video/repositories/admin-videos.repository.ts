import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { VideoEntity, ServiceItemEntity } from '@src/entities';
import {
  CreateVideosDto,
  ListVideosResponseDto,
  UpdateVideosDto,
} from '@src/modules/admin/video/dto/admin.video.dto';

@Injectable()
export class AdminVideosRepository {
  constructor(
    @InjectRepository(VideoEntity)
    private readonly _videoRepository: Repository<VideoEntity>,
    @InjectRepository(ServiceItemEntity)
    private readonly _serviceItemRepository: Repository<ServiceItemEntity>,
  ) {}
  async saveVideo(createVideoDto: CreateVideosDto): Promise<VideoEntity> {
    return this._videoRepository.save({
      ...createVideoDto,
    });
  }

  async updateVideo(
    id: number,
    updateVideoDto: UpdateVideosDto,
  ): Promise<VideoEntity> {
    const data = { ...updateVideoDto, updatedAt: new Date() };
    await this._videoRepository.update(id, {
      ...data,
    });
    return this.findById(id);
  }

  async listVideo(skip: number, take: number): Promise<ListVideosResponseDto> {
    const [video, amount] = await this._videoRepository.findAndCount({
      skip,
      take,
      order: { createdAt: 'DESC' },
    });
    return {
      amount,
      items: video,
    };
  }

  async findById(id: number): Promise<VideoEntity> {
    return this._videoRepository.findOneBy({ id });
  }

  async hardDeleteVideo(id: string): Promise<void> {
    await this._videoRepository.delete(id);
  }
}
