import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminVacancyRepliesRepository } from '@modules/admin/vacancy-reply/repositories';

@Injectable()
export class DeleteVacancyRepliesInterceptor implements NestInterceptor {
  constructor(
    private readonly _vacancyRepliesRepository: AdminVacancyRepliesRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const vacancyReply = await this._vacancyRepliesRepository.findById(id);
    if (!vacancyReply) throw new NotFoundException('VacancyReplies Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'Vacancy Reply Is Deleted Successfully.',
      })),
    );
  }
}
