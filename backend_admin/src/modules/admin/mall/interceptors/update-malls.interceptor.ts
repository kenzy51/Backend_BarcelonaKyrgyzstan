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
import { AdminMallsRepository } from '@modules/admin/mall/repositories';

@Injectable()
export class UpdateMallsInterceptor implements NestInterceptor {
  constructor(private readonly _mallsRepository: AdminMallsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const mall = await this._mallsRepository.findById(id);
    if (!mall) throw new NotFoundException('Mall Не найден');
    const title = request.body.title;
    if (title) {
      const mallTitle = await this._mallsRepository.findByTitle(title.ru);
      if (mallTitle)
        throw new ConflictException('Mall с таким title уже существует.');
    }

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
