import {
  BadRequestException,
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminVacanciesRepository } from '@modules/admin/vacancy/repositories';
import { validateImages } from '@shared/utils';

@Injectable()
export class CreateVacanciesInterceptor implements NestInterceptor {
  constructor(
    private readonly _vacanciesRepository: AdminVacanciesRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const images = request.body.images;
    if (images) await validateImages(images);

    const title = request.body.title;
    if (!title) throw new BadRequestException('Title должен быть передан');
    const vacancy = await this._vacanciesRepository.findByTitle(title.ru);
    if (vacancy)
      throw new ConflictException('Vacancy с таким title уже существует.');

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
