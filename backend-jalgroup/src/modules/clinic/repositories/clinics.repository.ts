import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ClinicEntity } from '@src/entities';
import { ListClinicsResponseDto } from '@src/modules/clinic/dto/clinic.dto';

@Injectable()
export class ClinicsRepository {
  constructor(
    @InjectRepository(ClinicEntity)
    private readonly _clinicRepository: Repository<ClinicEntity>,
  ) {}

  async listClinic(
    skip: number,
    take: number,
  ): Promise<ListClinicsResponseDto> {
    const [clinic, amount] = await this._clinicRepository.findAndCount({
      skip,
      take,
      relations: ['service_items'],
    });
    return {
      amount,
      items: clinic,
    };
  }

  async findById(id: number): Promise<ClinicEntity> {
    return this._clinicRepository.findOne({
      where: { id },
      relations: ['service_items'],
    });
  }
}
