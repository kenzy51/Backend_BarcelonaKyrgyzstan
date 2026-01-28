import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ApartmentEntity, ProjectBlockEntity } from '@src/entities';
import {
  CreateApartmentsDto,
  ListApartmentsResponseDto,
  UpdateApartmentsDto,
} from '@src/modules/admin/apartment/dto/admin.apartment.dto';
import {
  ApartmentDecoration,
  ApartmentQuarter,
  ApartmentStatuses,
  ApartmentTypes,
} from '@shared/enums';
import { omitValue } from '@shared/utils';

@Injectable()
export class AdminApartmentsRepository {
  constructor(
    @InjectRepository(ApartmentEntity)
    private readonly _apartmentRepository: Repository<ApartmentEntity>,
  ) {}

  async findByTitle(title: string): Promise<ApartmentEntity> {
    return this._apartmentRepository.findOne({
      where: { title: { ru: title } },
    });
  }

  async saveApartment(
    createApartmentDto: CreateApartmentsDto,
    project_block: ProjectBlockEntity,
  ): Promise<ApartmentEntity> {
    const apartment = await omitValue(createApartmentDto, ['projectBlockId']);
    return this._apartmentRepository.save({
      ...apartment,
      project_block,
      status: ApartmentStatuses.active,
    });
  }

  async updateApartment(
    id: number,
    updateApartmentDto: UpdateApartmentsDto,
    project_block: {
      project_block?: ProjectBlockEntity;
    },
  ): Promise<ApartmentEntity> {
    const apartment = await omitValue(updateApartmentDto, ['projectBlockId']);
    const data = {
      ...apartment,
      updatedAt: new Date(),
      project_block: project_block.project_block,
    };
    await this._apartmentRepository.update(id, {
      ...data,
    });
    return this.findById(id);
  }

  async listApartment(
    skip: number,
    take: number,
    status: ApartmentStatuses,
    type?: ApartmentTypes,
    quarter_completion?: ApartmentQuarter,
    decoration?: ApartmentDecoration,
  ): Promise<ListApartmentsResponseDto> {
    const [apartment, amount] = await this._apartmentRepository.findAndCount({
      skip,
      take,
      where: { type, status, quarter_completion, decoration },
      order: { createdAt: 'DESC' },
    });
    return {
      amount,
      items: apartment,
    };
  }

  async findById(id: number): Promise<ApartmentEntity> {
    return this._apartmentRepository.findOneBy({ id });
  }

  async soldApartment(id: number): Promise<ApartmentEntity> {
    await this._apartmentRepository.update(id, {
      status: ApartmentStatuses.sold,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async activeApartment(id: number): Promise<ApartmentEntity> {
    await this._apartmentRepository.update(id, {
      status: ApartmentStatuses.active,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async deleteApartment(id: number): Promise<ApartmentEntity> {
    await this._apartmentRepository.update(id, {
      status: ApartmentStatuses.deleted,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async hardDeleteApartment(id: number): Promise<void> {
    await this._apartmentRepository.delete(id);
  }
}
