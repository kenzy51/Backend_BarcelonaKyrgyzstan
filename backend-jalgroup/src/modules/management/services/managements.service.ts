import { Injectable } from '@nestjs/common';
import { ManagementsRepository } from '@modules/management/repositories';
import { ListManagementsResponseDto } from '@modules/management/dto';

@Injectable()
export class ManagementsService {
  constructor(private readonly _ManagementsRepository: ManagementsRepository) {}

  async listManagements(
    skip = 0,
    take = 10,
  ): Promise<ListManagementsResponseDto> {
    return this._ManagementsRepository.listManagement(skip, take);
  }
}
