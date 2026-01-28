import { InjectRepository } from '@nestjs/typeorm';
import { TheProjectEntity } from '@src/entities/the-project.entity';
import { Repository } from 'typeorm';

export class TheProjectRepository {
  constructor(
    @InjectRepository(TheProjectEntity)
    private readonly _theProjectEntity: Repository<TheProjectEntity>,
  ) {}
  async find() {
    return await this._theProjectEntity.find();
  }
}
