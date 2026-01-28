import { HttpException, Injectable } from '@nestjs/common';
import { Between, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { JalgroupApplicationEntity } from '@src/entities';
import { CreateJalgroupApplicationsDto } from '@src/modules/jalgroup-application/dto/jalgroup-application.dto';
import { JalgroupApplicationsStatuses } from '@shared/enums';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class JalgroupApplicationsRepository {
  constructor(
    @InjectRepository(JalgroupApplicationEntity)
    private readonly _jalgroupApplicationRepository: Repository<JalgroupApplicationEntity>,
  ) {}

  async createJalgroupApplication(
    dto: CreateJalgroupApplicationsDto,
  ): Promise<JalgroupApplicationEntity> {
    return this._jalgroupApplicationRepository.save({
      ...dto,
      status: JalgroupApplicationsStatuses.active,
    });
  }

  async findById(id: number): Promise<JalgroupApplicationEntity> {
    return this._jalgroupApplicationRepository.findOneBy({ id });
  }

  async findByEmail(email: string): Promise<JalgroupApplicationEntity> {
    return this._jalgroupApplicationRepository.findOneBy({ email });
  }

  async isLastJalgroupApplicationOlderThanHalfMinute(
    email: string,
  ): Promise<void> {
    const application = await this._jalgroupApplicationRepository.findOne({
      where: { email },
      order: { createdAt: 'DESC' },
    });
    if (!application) return;
    const HALF_MINUTE = 30000;
    const timeSinceLastRefresh =
      Date.now() - application.createdAt?.getTime() ?? 0;
    if (timeSinceLastRefresh < HALF_MINUTE) {
      const time = Math.round((HALF_MINUTE - timeSinceLastRefresh) / 1000);
      throw new HttpException(
        { name: errorNameEnum.MANY_APPLICATION_REQUESTS, info: time },
        429,
      );
    }
  }

  async findFiveJalgroupApplications(email: string): Promise<void> {
    const ONE_DAY_BEFORE = new Date().getTime() - 86400000;
    const CURRENT_DAY = new Date().getTime();
    const applications = await this._jalgroupApplicationRepository.find({
      where: {
        email,
        createdAt: Between(new Date(ONE_DAY_BEFORE), new Date(CURRENT_DAY)),
      },
      order: { createdAt: 'DESC' },
    });
    if (applications.length >= 5)
      throw new HttpException(
        errorNameEnum.MORE_THAN_5_APPLICATIONS_PER_DAY,
        429,
      );
  }
}
