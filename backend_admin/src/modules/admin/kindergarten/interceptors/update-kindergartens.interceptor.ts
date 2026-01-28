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
import { AdminKindergartensRepository } from '@modules/admin/kindergarten/repositories';

@Injectable()
export class UpdateKindergartensInterceptor implements NestInterceptor {
  constructor(
    private readonly _kindergartensRepository: AdminKindergartensRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const kindergarten = await this._kindergartensRepository.findById(id);
    if (!kindergarten) throw new NotFoundException('Kindergarten Не найден');
    const title = request.body.title;
    if (title) {
      const kindergartenTitle = await this._kindergartensRepository.findByTitle(
        title.ru,
      );
      if (kindergartenTitle)
        throw new ConflictException(
          'Kindergarten с таким title уже существует.',
        );
    }

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
