import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { VacanciesRepository } from '@modules/vacancy/repositories';
import { VacancyStatuses } from '@shared/enums';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class VacanciesInterceptor implements NestInterceptor {
  constructor(private readonly _vacanciesRepository: VacanciesRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);
    const vacancy = await this._vacanciesRepository.findById(id);
    if (!vacancy || vacancy.status !== VacancyStatuses.active)
      throw new NotFoundException(errorNameEnum.VACANCY_NOT_FOUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        vacancy,
      })),
    );
  }
}
