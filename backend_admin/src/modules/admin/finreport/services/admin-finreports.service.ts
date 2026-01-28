import { Injectable } from '@nestjs/common';
import { AdminFinreportsRepository } from '@modules/admin/finreport/repositories';
import {
  CreateFinreportsDto,
  ListFinreportsResponseDto,
  UpdateFinreportsDto,
} from '@modules/admin/finreport/dto/admin.finreport.dto';
import { FinreportEntity } from '@src/entities';
import { FinreportTypes, QuarterTypes } from '@shared/enums';
import { MinioSevrice } from '@src/modules/core/minio/minio.service';

@Injectable()
export class AdminFinreportsService {
  constructor(
    private readonly _adminFinreportsRepository: AdminFinreportsRepository,
    private readonly _adminMinioService: MinioSevrice,
  ) {}

  async createFinreports(
    createFinreportsDto: CreateFinreportsDto,
  ): Promise<FinreportEntity> {
    return this._adminFinreportsRepository.saveFinreport(createFinreportsDto);
  }

  async updateFinreports(
    updateFinreportsDto: UpdateFinreportsDto,
    id: number,
  ): Promise<FinreportEntity> {
    const finreport = await this._adminFinreportsRepository.findById(id);
    const updateFinreport =
      await this._adminFinreportsRepository.updateFinreport(
        id,
        updateFinreportsDto,
      );
    if (updateFinreportsDto.url && finreport.url !== updateFinreportsDto.url) {
      await this._adminMinioService.deleteFilesByLink(finreport.url);
    }
    return updateFinreport;
  }

  async listFinreports(
    skip: number = 0,
    take: number = 10,
    type?: FinreportTypes,
    quarter?: QuarterTypes,
    year?: number,
    title?: string,
  ): Promise<ListFinreportsResponseDto> {
    return this._adminFinreportsRepository.listFinreport(
      skip,
      take,
      type,
      quarter,
      year,
      title,
    );
  }

  async hardDeleteFinreport(id: string): Promise<void> {
    const finreport = await this._adminFinreportsRepository.findById(
      Number(id),
    );
    await this._adminFinreportsRepository.hardDeleteFinreport(id);
    await this._adminMinioService.deleteFilesByLink(finreport.url);
  }
}
