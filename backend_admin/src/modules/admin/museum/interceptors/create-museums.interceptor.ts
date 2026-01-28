import {
  BadRequestException,
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminMuseumsRepository } from '@modules/admin/museum/repositories';
import { validateImages } from '@shared/utils';

@Injectable()
export class CreateMuseumsInterceptor implements NestInterceptor {
  constructor(private readonly _museumsRepository: AdminMuseumsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const currentMuseum = await this._museumsRepository.find();
    if (currentMuseum.length)
      throw new ConflictException('Table "Museum" exists in the database');

    const images = request.body.images;
    if (images) await validateImages(images);

    const title = request.body.title;
    if (!title) throw new BadRequestException('Title должен быть передан');
    const museum = await this._museumsRepository.findByTitle(title.ru);
    if (museum)
      throw new ConflictException('Museum с таким title уже существует.');

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
