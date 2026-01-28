import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ApplicationEntity } from '@src/entities';
import { CreateApplicationsDto } from '@src/modules/application/dto/application.dto';
import { ApplicationsStatuses } from '@shared/enums';

@Injectable()
export class ApplicationsRepository {
  constructor(
    @InjectRepository(ApplicationEntity)
    private readonly _applicationRepository: Repository<ApplicationEntity>,
  ) {}

  async createApplication(
    dto: CreateApplicationsDto,
  ): Promise<ApplicationEntity> {
    return this._applicationRepository.save({
      ...dto,
      status: ApplicationsStatuses.active,
    });
  }

  async findById(id: number): Promise<ApplicationEntity> {
    return this._applicationRepository.findOneBy({ id });
  }

  async findByEmail(email: string): Promise<ApplicationEntity> {
    return this._applicationRepository.findOneBy({ email });
  }
}
