import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { AdminApartmentsRepository } from '@modules/admin/apartment/repositories';
import {
  CreateApartmentsDto,
  ListApartmentsResponseDto,
  UpdateApartmentsDto,
} from '@modules/admin/apartment/dto/admin.apartment.dto';
import { ApartmentEntity } from '@src/entities';
import {
  ApartmentDecoration,
  ApartmentQuarter,
  ApartmentStatuses,
  ApartmentTypes,
} from '@shared/enums';
import { AdminProjectBlocksRepository } from '@modules/admin/project-block/repositories';
import { StatusApartmentsDto } from '@modules/admin/apartment/dto';
import { MinioSevrice } from '@modules/core/minio/minio.service';

@Injectable()
export class AdminApartmentsService {
  constructor(
    private readonly _adminApartmentsRepository: AdminApartmentsRepository,
    private readonly _adminProjectBlocksRepository: AdminProjectBlocksRepository,
    private readonly _adminMinioService: MinioSevrice,
  ) {}

  async createApartments(
    createApartmentsDto: CreateApartmentsDto,
  ): Promise<ApartmentEntity> {
    const projectBlock = await this._adminProjectBlocksRepository.findById(
      createApartmentsDto.projectBlockId,
    );
    if (!projectBlock)
      throw new NotFoundException(
        `Project Block ${createApartmentsDto.projectBlockId} doesn't Exists`,
      );
    if (!createApartmentsDto.images.length) {
      throw new BadRequestException(
        'The images field cannot be an empty array',
      );
    }
    return this._adminApartmentsRepository.saveApartment(
      createApartmentsDto,
      projectBlock,
    );
  }

  async updateApartments(
    updateApartmentsDto: UpdateApartmentsDto,
    id: number,
  ): Promise<ApartmentEntity> {
    let block_project;
    const project_block = {};
    const apartment = await this._adminApartmentsRepository.findById(id);
    if (updateApartmentsDto.projectBlockId) {
      block_project = await this._adminProjectBlocksRepository.findById(
        updateApartmentsDto.projectBlockId,
      );
      if (!block_project)
        throw new NotFoundException(
          `Project Block ${updateApartmentsDto.projectBlockId} doesn't Exists`,
        );
      Object.assign(project_block, { project_block: block_project });
    }
    const updateApartment =
      await this._adminApartmentsRepository.updateApartment(
        id,
        updateApartmentsDto,
        project_block,
      );
    const diff = apartment.images.filter(
      (item) => !updateApartmentsDto.images.includes(item),
    );
    await this._adminMinioService.deleteFilesByLink(diff);
    return updateApartment;
  }

  async listApartments(
    skip: number = 0,
    take: number = 10,
    status: ApartmentStatuses = ApartmentStatuses.active,
    type?: ApartmentTypes,
    quarter_completion?: ApartmentQuarter,
    decoration?: ApartmentDecoration,
  ): Promise<ListApartmentsResponseDto> {
    return this._adminApartmentsRepository.listApartment(
      skip,
      take,
      status,
      type,
      quarter_completion,
      decoration,
    );
  }

  async soldApartments(
    archiveApartmentsDto: StatusApartmentsDto,
  ): Promise<ApartmentEntity[]> {
    const { ids } = archiveApartmentsDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminApartmentsRepository.soldApartment(id);
      }),
    );
  }

  async activeApartments(
    activeApartmentsDto: StatusApartmentsDto,
  ): Promise<ApartmentEntity[]> {
    const { ids } = activeApartmentsDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminApartmentsRepository.activeApartment(id);
      }),
    );
  }

  async deleteApartments(
    deleteApartmentsDto: StatusApartmentsDto,
  ): Promise<ApartmentEntity[]> {
    const { ids } = deleteApartmentsDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminApartmentsRepository.deleteApartment(id);
      }),
    );
  }

  async hardDeleteApartments(id: number): Promise<void> {
    const apartment = await this._adminApartmentsRepository.findById(id);
    await this._adminApartmentsRepository.hardDeleteApartment(id);
    await this._adminMinioService.deleteFilesByLink(apartment.images);
  }
}
