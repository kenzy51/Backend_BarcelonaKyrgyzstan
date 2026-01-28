import {
  BadRequestException,
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminCampsRepository } from '@modules/admin/camp/repositories';
import { validateImages } from '@shared/utils';

@Injectable()
export class CreateCampsInterceptor implements NestInterceptor {
  constructor(private readonly _campsRepository: AdminCampsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const currentCamp = await this._campsRepository.find();
    if (currentCamp.length)
      throw new ConflictException('Table "Camp" exists in the database');

    const images = request.body.images;
    if (images) await validateImages(images);

    const title = request.body.title;
    if (!title) throw new BadRequestException('Title должен быть передан');
    const campTitle = await this._campsRepository.findByTitle(title.ru);
    if (campTitle)
      throw new ConflictException('Camp с таким title уже существует.');
    const camp = await this._campsRepository.findByTitle(title.ru);
    if (camp) throw new ConflictException('Camp с таким title уже существует.');

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
