import {
  BadRequestException,
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminHotelsRepository } from '@modules/admin/hotel/repositories';

@Injectable()
export class UpdateHotelsInterceptor implements NestInterceptor {
  constructor(private readonly _hotelsRepository: AdminHotelsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const hotel = await this._hotelsRepository.findById(id);
    if (!hotel) throw new NotFoundException('Hotel Не найден');
    const title = request.body.title;
    if (title) {
      const hotelTitle = await this._hotelsRepository.findByTitle(title.ru);
      if (hotelTitle)
        throw new ConflictException('Hotel с таким title уже существует.');
    }

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
