import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminVacanciesRepository } from '@src/modules/admin/vacancy/repositories';
import { isIdValid } from '@utils/interceptor.utils';

@Injectable()
export class StatusVacanciesInterceptor implements NestInterceptor {
  constructor(
    private readonly _vacanciesRepository: AdminVacanciesRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const ids = request.body.ids;
    if (!ids) throw new BadRequestException('Массив Ids пустой');
    await this.validateIds(ids);

    return next.handle().pipe(
      map((data) => ({
        amount: data.length,
        vacancies: data,
      })),
    );
  }

  async validateIds(ids: number[]): Promise<void> {
    const validationPromises = ids.map(async (id: number) => {
      if (!isIdValid(id)) {
        throw new BadRequestException('Id ${id} должен быть целым числом');
      }
      const vacancy = await this._vacanciesRepository.findById(id);
      if (!vacancy) {
        throw new NotFoundException('Vacancies Не найден');
      }
    });

    await Promise.all(validationPromises);
  }
}
