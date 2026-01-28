import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ProjectEntity } from '@src/entities';
import {
  CreateProjectsDto,
  ListProjectsResponseDto,
  UpdateProjectsDto,
} from '@src/modules/admin/project/dto/admin.project.dto';
import { ProjectStatuses, ProjectTypes } from '@shared/enums';
import { AdminBannersRepository } from '@modules/admin/banner/repositories';
import { AdminVideosRepository } from '@modules/admin/video/repositories';
import { BannerDTO } from '@modules/admin/banner/dto';
import { VideoDTO } from '@modules/admin/video/dto';

@Injectable()
export class AdminProjectsRepository {
  constructor(
    @InjectRepository(ProjectEntity)
    private readonly _projectRepository: Repository<ProjectEntity>,
    private readonly _adminBannersRepository: AdminBannersRepository,
    private readonly _adminVideosRepository: AdminVideosRepository,
  ) {}

  async findByTitle(title: string): Promise<ProjectEntity> {
    return this._projectRepository.findOneBy({ title: { ru: title } });
  }

  async saveProject(
    createProjectDto: CreateProjectsDto,
  ): Promise<ProjectEntity> {
    const { banners, videos, ...dto } = createProjectDto;
    const ruBanner = await this._adminBannersRepository.findById(banners.ruId);
    if (!ruBanner) throw new NotFoundException('Banner не найден (ru)');
    const enBanner = await this._adminBannersRepository.findById(banners.enId);
    if (!enBanner) throw new NotFoundException('Banner не найден (en)');
    const kyBanner = await this._adminBannersRepository.findById(banners.kyId);
    if (!kyBanner) throw new NotFoundException('Banner не найден (ky)');
    await Promise.all([ruBanner, enBanner, kyBanner]);

    const bannersDTO: BannerDTO = { ru: ruBanner, en: enBanner, ky: kyBanner };

    let videosDTO: VideoDTO | null = null;

    if (createProjectDto.videos) {
      const ruVideo = await this._adminVideosRepository.findById(videos.ruId);
      if (!ruVideo) throw new NotFoundException('Video не найдено (ru)');
      const enVideo = await this._adminVideosRepository.findById(videos.enId);
      if (!enVideo) throw new NotFoundException('Video не найдено (en)');
      const kyVideo = await this._adminVideosRepository.findById(videos.kyId);
      if (!kyVideo) throw new NotFoundException('Video не найдено (kg)');
      await Promise.all([ruVideo, enVideo, kyVideo]);
      videosDTO = { ru: ruVideo, en: enVideo, ky: kyVideo };
    }
    return this._projectRepository.save({
      ...dto,
      banners: bannersDTO,
      videos: videosDTO,
      status: ProjectStatuses.active,
    });
  }

  async updateProject(
    id: number,
    updateProjectDto: UpdateProjectsDto,
  ): Promise<ProjectEntity> {
    const { banners, videos, ...dto } = updateProjectDto;
    const data: any = { updatedAt: new Date(), ...dto };
    if (banners) {
      const ru = await this._adminBannersRepository.findById(banners.ruId);
      if (!ru) throw new NotFoundException('Banner не найден (ru)');
      const en = await this._adminBannersRepository.findById(banners.enId);
      if (!en) throw new NotFoundException('Banner не найден (en)');
      const ky = await this._adminBannersRepository.findById(banners.kyId);
      if (!ky) throw new NotFoundException('Banner не найден (ky)');
      await Promise.all([ru, en, ky]);
      data.banners = {
        ru,
        en,
        ky,
      };
    }

    if (videos) {
      const ru = await this._adminVideosRepository.findById(videos.ruId);
      if (!ru) throw new NotFoundException('Video не найдено (ru)');
      const en = await this._adminVideosRepository.findById(videos.enId);
      if (!en) throw new NotFoundException('Video не найдено (en)');
      const ky = await this._adminVideosRepository.findById(videos.kyId);
      if (!ky) throw new NotFoundException('Video не найдено (kg)');
      await Promise.all([ru, en, ky]);
      data.videos = {
        ru,
        en,
        ky,
      };
    }
    await this._projectRepository.update(id, {
      ...data,
    });
    return this.findById(id);
  }

  async listProject(
    skip: number,
    take: number,
    status: ProjectStatuses,
    type: ProjectTypes,
  ): Promise<ListProjectsResponseDto> {
    const [project, amount] = await this._projectRepository.findAndCount({
      skip,
      take,
      where: { status, type },
      order: { createdAt: 'DESC' },
    });
    return {
      amount,
      items: project,
    };
  }

  async findById(id: number): Promise<ProjectEntity> {
    return this._projectRepository.findOneBy({ id });
  }

  async archiveProject(id: number): Promise<ProjectEntity> {
    await this._projectRepository.update(id, {
      status: ProjectStatuses.archieved,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async activeProject(id: number): Promise<ProjectEntity> {
    await this._projectRepository.update(id, {
      status: ProjectStatuses.active,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async deleteProject(id: number): Promise<ProjectEntity> {
    await this._projectRepository.update(id, {
      status: ProjectStatuses.deleted,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async hardDeleteProject(id: number): Promise<void> {
    await this._projectRepository.delete(id);
  }
}
