import {
  BadRequestException,
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminCafesRepository } from '@modules/admin/cafe/repositories';
import { validateImages } from '@shared/utils';

@Injectable()
export class CreateCafesInterceptor implements NestInterceptor {
  constructor(private readonly _cafesRepository: AdminCafesRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const images = request.body.images;
    if (images) await validateImages(images);

    const title = request.body.title;
    if (!title) throw new BadRequestException('Title должен быть передан');
    const cafeTitle = await this._cafesRepository.findByTitle(title.ru);
    if (cafeTitle)
      throw new ConflictException('Cafe с таким title уже существует.');
    const cafe = await this._cafesRepository.findByTitle(title.ru);
    if (cafe) throw new ConflictException('Cafe с таким title уже существует.');

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
