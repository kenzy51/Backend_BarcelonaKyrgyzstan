import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { FundersRepository } from '../repositories';
import { FundersStatuses } from '@shared/enums';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class FundersInterceptor implements NestInterceptor {
  constructor(private readonly _funderRepository: FundersRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);
    const funder = await this._funderRepository.findById(id);
    if (!funder || funder.status !== FundersStatuses.active)
      throw new NotFoundException(errorNameEnum.FUNDER_NOT_FPUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        funder,
      })),
    );
  }
}
