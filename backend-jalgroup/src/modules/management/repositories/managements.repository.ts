import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ManagementEntity } from '@src/entities';
import { ListManagementsResponseDto } from '@src/modules/management/dto';
import { ManagementsStatuses } from '@shared/enums';

@Injectable()
export class ManagementsRepository {
  constructor(
    @InjectRepository(ManagementEntity)
    private readonly _managementRepository: Repository<ManagementEntity>,
  ) {}

  async listManagement(
    skip: number,
    take: number,
  ): Promise<ListManagementsResponseDto> {
    const [management, amount] = await this._managementRepository.findAndCount({
      skip,
      take,
      where: { status: ManagementsStatuses.active },
    });
    return {
      amount,
      items: management,
    };
  }

  async findById(id: number): Promise<ManagementEntity> {
    return this._managementRepository.findOneBy({ id });
  }
}
