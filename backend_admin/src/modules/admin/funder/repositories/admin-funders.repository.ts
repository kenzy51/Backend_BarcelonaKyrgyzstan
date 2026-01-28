import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { FunderEntity } from '@src/entities';
import {
  CreateFundersDto,
  ListFundersResponseDto,
  UpdateFundersDto,
} from '@src/modules/admin/funder/dto/admin.funder.dto';
import { FundersStatuses, FunderTypes } from '@shared/enums';
import { FundersStatusesDto } from '@shared/dto/common.dto';

@Injectable()
export class AdminFundersRepository {
  constructor(
    @InjectRepository(FunderEntity)
    private readonly _funderRepository: Repository<FunderEntity>,
  ) {}

  async saveFunder(createFunderDto: CreateFundersDto): Promise<FunderEntity> {
    return this._funderRepository.save({
      ...createFunderDto,
      status: FundersStatuses.active,
    });
  }

  async updateFunder(
    id: number,
    updateFunderDto: UpdateFundersDto | FundersStatusesDto,
  ): Promise<FunderEntity> {
    const data = { ...updateFunderDto, updatedAt: new Date() };
    await this._funderRepository.update(id, {
      ...data,
    });
    return this.findById(id);
  }

  async listFunder(
    skip: number,
    take: number,
    status: FundersStatuses,
    funder_type: FunderTypes,
  ): Promise<ListFundersResponseDto> {
    const [funder, amount] = await this._funderRepository.findAndCount({
      skip,
      take,
      where: { status, funder_type },
      order: { createdAt: 'DESC' },
    });
    return {
      amount,
      items: funder,
    };
  }

  async findById(id: number): Promise<FunderEntity> {
    return this._funderRepository.findOneBy({ id });
  }

  async findByName(name: string): Promise<FunderEntity> {
    return this._funderRepository.findOneBy({ name: { ru: name } });
  }

  async archiveFunder(id: number): Promise<FunderEntity> {
    await this._funderRepository.update(id, {
      status: FundersStatuses.archieved,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async activeFunder(id: number): Promise<FunderEntity> {
    await this._funderRepository.update(id, {
      status: FundersStatuses.active,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async deleteFunder(id: number): Promise<FunderEntity> {
    await this._funderRepository.update(id, {
      status: FundersStatuses.deleted,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async hardDeleteFunder(id: number): Promise<void> {
    await this._funderRepository.delete(id);
  }
}
