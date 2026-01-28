import {
  BadRequestException,
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminKindergartensRepository } from '@modules/admin/kindergarten/repositories';
import { validateImages } from '@shared/utils';

@Injectable()
export class CreateKindergartensInterceptor implements NestInterceptor {
  constructor(
    private readonly _kindergartensRepository: AdminKindergartensRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const currentKindergarten = await this._kindergartensRepository.find();
    if (currentKindergarten.length)
      throw new ConflictException(
        'Table "Kindergarten" exists in the database',
      );

    const images = request.body.images;
    if (images) await validateImages(images);

    const title = request.body.title;
    if (!title) throw new BadRequestException('Title должен быть передан');
    const kindergarten = await this._kindergartensRepository.findByTitle(
      title.ru,
    );
    if (kindergarten)
      throw new ConflictException('Kindergarten с таким title уже существует.');

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
