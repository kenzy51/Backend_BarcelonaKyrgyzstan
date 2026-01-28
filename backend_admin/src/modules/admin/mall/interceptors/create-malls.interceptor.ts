import {
  BadRequestException,
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminMallsRepository } from '@modules/admin/mall/repositories';
import { validateImages } from '@shared/utils';

@Injectable()
export class CreateMallsInterceptor implements NestInterceptor {
  constructor(private readonly _mallsRepository: AdminMallsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const currentMall = await this._mallsRepository.find();
    if (currentMall.length)
      throw new ConflictException('Table "Mall" exists in the database');

    const images = request.body.images;
    if (images) await validateImages(images);

    const title = request.body.title;
    if (!title) throw new BadRequestException('Title должен быть передан');
    const mall = await this._mallsRepository.findByTitle(title.ru);
    if (mall) throw new ConflictException('Mall с таким title уже существует.');

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
