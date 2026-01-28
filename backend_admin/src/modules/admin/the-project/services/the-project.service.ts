import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { AdminTheProjectRepository } from '../repositories/the-project.repository';
import {
  CreateTheProjectDTO,
  UpdateTheProjectDTO,
} from '../dto/the-project.dto';
import { MinioSevrice } from '@src/modules/core/minio/minio.service';

@Injectable()
export class AdminTheProjectService {
  constructor(
    private readonly _theProjectRepository: AdminTheProjectRepository,
    private readonly _adminMinioService: MinioSevrice,
  ) {}

  async createTheProject(dto: CreateTheProjectDTO) {
    const currentTheProject = await this._theProjectRepository.find();
    if (currentTheProject.length)
      throw new ConflictException('Table "The Project" exists in the database');
    return this._theProjectRepository.createTheProject(dto);
  }

  async updateTheProject(id: number, updateTheProjectDto: UpdateTheProjectDTO) {
    const theProject = await this._theProjectRepository.findById(id);
    const updateTheProject = await this._theProjectRepository.updateTheProject(
      id,
      updateTheProjectDto,
    );
    if (updateTheProjectDto.images) {
      const diff = theProject.images.filter(
        (item) => !updateTheProjectDto.images.includes(item),
      );
      await this._adminMinioService.deleteFilesByLink(diff);
    }
    return updateTheProject;
  }

  async getTheProject(id: number) {
    const theProject = await this._theProjectRepository.getTheProject(id);
    if (!theProject)
      throw new NotFoundException('Tables "The Project" Не найден');
    return theProject;
  }

  async findTheProject() {
    return this._theProjectRepository.find();
  }

  async removeTheProject(id: number) {
    const currentTheProject =
      await this._theProjectRepository.getTheProject(id);
    if (!currentTheProject)
      throw new NotFoundException('Information The Project Не найден');
    await this._theProjectRepository.removeTheProject(currentTheProject);
    await this._adminMinioService.deleteFilesByLink(currentTheProject.images);
    return { successfule: true };
  }
}
