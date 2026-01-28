import { Injectable } from '@nestjs/common';
import { ProjectBlocksRepository } from '@modules/project-block/repositories';
import { ListProjectBlocksResponseDto } from '@modules/project-block/dto/project-block.dto';

@Injectable()
export class ProjectBlocksService {
  constructor(
    private readonly _projectBlocksRepository: ProjectBlocksRepository,
  ) {}

  async listProjectBlocks(
    skip = 0,
    take = 10,
  ): Promise<ListProjectBlocksResponseDto> {
    return this._projectBlocksRepository.listProjectBlock(skip, take);
  }
}
