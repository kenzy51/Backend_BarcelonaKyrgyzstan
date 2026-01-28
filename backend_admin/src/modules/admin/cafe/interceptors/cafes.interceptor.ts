import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminCafesRepository } from '@modules/admin/cafe/repositories';

@Injectable()
export class CafesInterceptor implements NestInterceptor {
  constructor(private readonly _cafesRepository: AdminCafesRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const cafe = await this._cafesRepository.findById(id);
    if (!cafe) throw new NotFoundException('Cafe Не найден');

    return next.handle().pipe(
      map((data) => ({
        ...data,
        cafe,
      })),
    );
  }
}
