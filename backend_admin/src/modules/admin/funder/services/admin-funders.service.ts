import { Injectable } from '@nestjs/common';
import { AdminFundersRepository } from '@src/modules/admin/funder/repositories';
import {
  CreateFundersDto,
  ListFundersResponseDto,
  StatusFundersDto,
  UpdateFundersDto,
} from '@src/modules/admin/funder/dto/admin.funder.dto';
import { FunderEntity } from '@src/entities';
import { FundersStatuses, FunderTypes } from '@shared/enums';
import { getFileName } from '@utils/index';
import { MinioSevrice } from '@src/modules/core/minio/minio.service';

@Injectable()
export class AdminFundersService {
  constructor(
    private readonly _adminFundersRepository: AdminFundersRepository,
    private readonly _adminMinioService: MinioSevrice,
  ) {}

  async createFunders(
    createFundersDto: CreateFundersDto,
  ): Promise<FunderEntity> {
    return this._adminFundersRepository.saveFunder(createFundersDto);
  }

  async updateFunders(
    updateFundersDto: UpdateFundersDto,
    id: number,
  ): Promise<FunderEntity> {
    const funder = await this._adminFundersRepository.findById(id);
    const updateFunder = await this._adminFundersRepository.updateFunder(
      id,
      updateFundersDto,
    );
    if (updateFundersDto.url && funder.photo !== updateFundersDto.photo) {
      await this._adminMinioService.deleteFilesByLink(funder.photo);
    }
    return updateFunder;
  }

  async listFunders(
    status: FundersStatuses = FundersStatuses.active,
    type: FunderTypes = FunderTypes.barca_experience,
    skip: number = 0,
    take: number = 10,
  ): Promise<ListFundersResponseDto> {
    return this._adminFundersRepository.listFunder(skip, take, status, type);
  }

  async archiveFunders(
    archiveFundersDto: StatusFundersDto,
  ): Promise<FunderEntity[]> {
    const { ids } = archiveFundersDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminFundersRepository.archiveFunder(id);
      }),
    );
  }

  async activeFunders(
    activeFundersDto: StatusFundersDto,
  ): Promise<FunderEntity[]> {
    const { ids } = activeFundersDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminFundersRepository.activeFunder(id);
      }),
    );
  }

  async deleteFunders(deleteFundersDto: StatusFundersDto) {
    const { ids } = deleteFundersDto;
    await Promise.all(
      ids.map(async (id) => {
        return await this.hardDeleteFunder(id);
      }),
    );
  }

  async hardDeleteFunder(id: number): Promise<void> {
    const funder = await this._adminFundersRepository.findById(Number(id));
    await this._adminFundersRepository.hardDeleteFunder(id);
    const file = getFileName(funder.photo);
    await this._adminMinioService.deleteFile({ file });
  }
}
