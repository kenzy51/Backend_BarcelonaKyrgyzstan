import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminFundersRepository } from '@modules/admin/funder/repositories';

@Injectable()
export class DeleteFundersInterceptor implements NestInterceptor {
  constructor(private readonly _fundersRepository: AdminFundersRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const funder = await this._fundersRepository.findById(id);
    if (!funder) throw new NotFoundException('Funders Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'Funder Is Deleted Successfully.',
      })),
    );
  }
}
