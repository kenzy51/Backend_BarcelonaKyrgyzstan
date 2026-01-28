import {
  BadRequestException,
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminHotelsRepository } from '@modules/admin/hotel/repositories';
import { validateImages } from '@shared/utils';

@Injectable()
export class CreateHotelsInterceptor implements NestInterceptor {
  constructor(private readonly _hotelsRepository: AdminHotelsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const currentHotel = await this._hotelsRepository.find();
    if (currentHotel.length)
      throw new ConflictException('Table "Hotel" exists in the database');

    const images = request.body.images;
    if (images) await validateImages(images);

    const title = request.body.title;
    if (!title) throw new BadRequestException('Title должен быть передан');
    const hotelTitle = await this._hotelsRepository.findByTitle(title.ru);
    if (hotelTitle)
      throw new ConflictException('Hotel с таким title уже существует.');
    const hotel = await this._hotelsRepository.findByTitle(title.ru);
    if (hotel)
      throw new ConflictException('Hotel с таким title уже существует.');

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
