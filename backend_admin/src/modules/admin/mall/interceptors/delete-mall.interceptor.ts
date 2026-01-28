import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminMallsRepository } from '@src/modules/admin/mall/repositories';

@Injectable()
export class DeleteMallInterceptor implements NestInterceptor {
  constructor(private readonly _mallRepository: AdminMallsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const mall = await this._mallRepository.findById(id);
    if (!mall) throw new NotFoundException('Mall Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'Mall Deleted Successfully.',
      })),
    );
  }
}
