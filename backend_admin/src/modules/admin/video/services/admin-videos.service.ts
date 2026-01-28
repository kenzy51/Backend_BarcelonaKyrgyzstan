import { Injectable } from '@nestjs/common';
import { AdminVideosRepository } from '@modules/admin/video/repositories';
import {
  CreateVideosDto,
  ListVideosResponseDto,
  UpdateVideosDto,
} from '@modules/admin/video/dto/admin.video.dto';
import { VideoEntity } from '@src/entities';
import { MinioSevrice } from '@src/modules/core/minio/minio.service';

@Injectable()
export class AdminVideosService {
  constructor(
    private readonly _adminVideosRepository: AdminVideosRepository,
    private readonly _adminMinioService: MinioSevrice,
  ) {}

  async createVideos(createVideosDto: CreateVideosDto): Promise<VideoEntity> {
    return this._adminVideosRepository.saveVideo(createVideosDto);
  }

  async updateVideos(
    updateVideosDto: UpdateVideosDto,
    id: number,
  ): Promise<VideoEntity> {
    const video = await this._adminVideosRepository.findById(id);
    const updateVideo = await this._adminVideosRepository.updateVideo(
      id,
      updateVideosDto,
    );

    if (
      updateVideosDto.preview_path &&
      video.preview_path !== updateVideosDto.preview_path
    ) {
      await this._adminMinioService.deleteFilesByLink(video.preview_path);
    }
    if (updateVideosDto.video && video.video !== updateVideosDto.video) {
      await this._adminMinioService.deleteFilesByLink(video.video);
    }
    return updateVideo;
  }

  async listVideos(
    skip: number = 0,
    take: number = 10,
  ): Promise<ListVideosResponseDto> {
    return this._adminVideosRepository.listVideo(skip, take);
  }

  async hardDeleteVideo(id: string): Promise<void> {
    const video = await this._adminVideosRepository.findById(Number(id));
    await this._adminVideosRepository.hardDeleteVideo(id);
    await this._adminMinioService.deleteFilesByLink(video.preview_path);
    await this._adminMinioService.deleteFilesByLink(video.video);
  }
}
