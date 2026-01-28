import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminCafesRepository } from '@src/modules/admin/cafe/repositories';

@Injectable()
export class DeleteCafeInterceptor implements NestInterceptor {
  constructor(private readonly _cafeRepository: AdminCafesRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const cafe = await this._cafeRepository.findById(id);
    if (!cafe) throw new NotFoundException('Cafe Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'Cafe Deleted Successfully.',
      })),
    );
  }
}
