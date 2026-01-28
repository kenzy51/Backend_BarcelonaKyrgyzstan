import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminNewsRepository } from '@src/modules/admin/news/repositories';
import { validate as uuidValidate, version as uuidVersion } from 'uuid';

@Injectable()
export class DeleteNewsInterceptor implements NestInterceptor {
  constructor(private readonly _newsRepository: AdminNewsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    if (!(uuidValidate(id) && uuidVersion(id) === 4)) {
      throw new BadRequestException('Неверный UUIDv4 формат');
    }
    const news = await this._newsRepository.findById(id);
    if (!news) throw new NotFoundException('News Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'News Deleted Successfully.',
      })),
    );
  }
}
