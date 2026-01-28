import { Injectable } from '@nestjs/common';
import { ExperienceMainpagesRepository } from '@modules/experience-mainpage/repositories';
import { ListExperienceMainpagesResponseDto } from '@modules/experience-mainpage/dto/experience-mainpage.dto';

@Injectable()
export class ExperienceMainpagesService {
  constructor(
    private readonly _experienceMainpagesRepository: ExperienceMainpagesRepository,
  ) {}

  async listExperienceMainpages(
    skip = 0,
    take = 10,
  ): Promise<ListExperienceMainpagesResponseDto> {
    return this._experienceMainpagesRepository.listExperienceMainpage(
      skip,
      take,
    );
  }
}
