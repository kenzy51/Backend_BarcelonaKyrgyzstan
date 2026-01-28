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
import { AdminVacanciesRepository } from '@modules/admin/vacancy/repositories';

@Injectable()
export class UpdateVacanciesInterceptor implements NestInterceptor {
  constructor(
    private readonly _vacanciesRepository: AdminVacanciesRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const vacancy = await this._vacanciesRepository.findById(id);
    if (!vacancy) throw new NotFoundException('Vacancy Не найден');
    const title = request.body.title;
    if (title) {
      const vacancyTitle = await this._vacanciesRepository.findByTitle(
        title.ru,
      );
      if (vacancyTitle)
        throw new ConflictException('Vacancy с таким title уже существует.');
    }

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
