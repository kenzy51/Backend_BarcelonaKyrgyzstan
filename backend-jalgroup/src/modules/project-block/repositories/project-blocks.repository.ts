import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ProjectBlockEntity } from '@src/entities';
import { ListProjectBlocksResponseDto } from '@src/modules/project-block/dto';

@Injectable()
export class ProjectBlocksRepository {
  constructor(
    @InjectRepository(ProjectBlockEntity)
    private readonly _projectRepository: Repository<ProjectBlockEntity>,
  ) {}

  async listProjectBlock(
    skip: number,
    take: number,
  ): Promise<ListProjectBlocksResponseDto> {
    const [projects, amount] = await this._projectRepository.findAndCount({
      skip,
      take,
    });
    return {
      amount,
      items: projects,
    };
  }

  async findById(id: number) {
    return this._projectRepository.findOneBy({ id });
  }
}
