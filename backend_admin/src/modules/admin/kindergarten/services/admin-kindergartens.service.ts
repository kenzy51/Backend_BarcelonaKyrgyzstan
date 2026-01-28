import { Injectable } from '@nestjs/common';
import { AdminKindergartensRepository } from '@src/modules/admin/kindergarten/repositories';
import {
  CreateKindergartensDto,
  ListKindergartensResponseDto,
  UpdateKindergartensDto,
} from '@src/modules/admin/kindergarten/dto/admin.kindergarten.dto';
import { KindergartenEntity } from '@src/entities';
import { KindergartenTypes } from '@shared/enums';
import { MinioSevrice } from '@src/modules/core/minio/minio.service';
import { getFileName } from '@utils/file.utils';

@Injectable()
export class AdminKindergartensService {
  constructor(
    private readonly _adminKindergartensRepository: AdminKindergartensRepository,
    private readonly _adminMinioService: MinioSevrice,
  ) {}

  async createKindergartens(
    createKindergartensDto: CreateKindergartensDto,
  ): Promise<KindergartenEntity> {
    return this._adminKindergartensRepository.saveKindergarten(
      createKindergartensDto,
    );
  }

  async updateKindergartens(
    updateKindergartensDto: UpdateKindergartensDto,
    id: number,
  ): Promise<KindergartenEntity> {
    return await this._adminKindergartensRepository.updateKindergarten(
      id,
      updateKindergartensDto,
    );
  }

  async listKindergartens(
    skip: number = 0,
    take: number = 10,
    type: KindergartenTypes = KindergartenTypes.bishkek,
  ): Promise<ListKindergartensResponseDto> {
    return this._adminKindergartensRepository.listKindergarten(
      skip,
      take,
      type,
    );
  }

  async hardDeleteKindergarten(id: string): Promise<void> {
    const kindergarten = await this._adminKindergartensRepository.findById(
      Number(id),
    );
    await this._adminKindergartensRepository.hardDeleteKindergarten(id);
    for (const item of kindergarten.images) {
      const file = getFileName(item);
      await this._adminMinioService.deleteFile({ file });
    }
  }
}
