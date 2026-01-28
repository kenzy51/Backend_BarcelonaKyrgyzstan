import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminFundersRepository } from '../repositories';

@Injectable()
export class FundersInterceptor implements NestInterceptor {
  constructor(private readonly _fundersRepository: AdminFundersRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const trainer = await this._fundersRepository.findById(id);
    if (!trainer) throw new NotFoundException('Funder Не найден');

    return next.handle().pipe(
      map((data) => ({
        ...data,
        trainer,
      })),
    );
  }
}
