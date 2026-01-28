import { Injectable, NotFoundException } from '@nestjs/common';
import { TheProjectRepository } from '../repositories/the-project.repository';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class TheProjectService {
  constructor(private readonly _theProjectRepository: TheProjectRepository) {}

  async findTheProject() {
    const project = await this._theProjectRepository.find();
    if (!project.length)
      throw new NotFoundException(errorNameEnum.THE_PROJECT_NOT_FOUND);
    return project[0];
  }
}
