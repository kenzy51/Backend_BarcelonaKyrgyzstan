import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ExperienceMainpageEntity } from '@src/entities';
import { ListExperienceMainpagesResponseDto } from '@src/modules/experience-mainpage/dto/experience-mainpage.dto';

@Injectable()
export class ExperienceMainpagesRepository {
  constructor(
    @InjectRepository(ExperienceMainpageEntity)
    private readonly _experienceMainpageRepository: Repository<ExperienceMainpageEntity>,
  ) {}

  async listExperienceMainpage(
    skip: number,
    take: number,
  ): Promise<ListExperienceMainpagesResponseDto> {
    const [experienceMainpage, amount] =
      await this._experienceMainpageRepository.findAndCount({
        skip,
        take,
      });
    return {
      amount,
      items: experienceMainpage,
    };
  }

  async findById(id: number): Promise<ExperienceMainpageEntity> {
    return this._experienceMainpageRepository.findOne({
      where: { id },
    });
  }
}
