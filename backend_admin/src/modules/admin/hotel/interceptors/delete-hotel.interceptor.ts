import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminHotelsRepository } from '@src/modules/admin/hotel/repositories';

@Injectable()
export class DeleteHotelInterceptor implements NestInterceptor {
  constructor(private readonly _hotelRepository: AdminHotelsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const hotel = await this._hotelRepository.findById(id);
    if (!hotel) throw new NotFoundException('Hotel Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'Hotel Deleted Successfully.',
      })),
    );
  }
}
