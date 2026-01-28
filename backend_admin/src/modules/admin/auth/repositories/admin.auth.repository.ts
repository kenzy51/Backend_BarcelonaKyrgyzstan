import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { AdminEntity } from '@src/entities';
import { CreateAdmin } from '@modules/admin/auth/types';

@Injectable()
export class AdminAuthRepository {
  constructor(
    @InjectRepository(AdminEntity)
    private readonly _adminRepository: Repository<AdminEntity>,
  ) {}

  async findByUsername(username: string): Promise<AdminEntity> {
    return this._adminRepository.findOneBy({ username });
  }

  async saveAdmin(registerDto: CreateAdmin): Promise<AdminEntity> {
    const admin = await this._adminRepository.save(registerDto);
    return await this._adminRepository.findOneBy({ id: admin.id });
  }

  async findById(id: number): Promise<AdminEntity> {
    return this._adminRepository.findOneBy({ id });
  }
}
