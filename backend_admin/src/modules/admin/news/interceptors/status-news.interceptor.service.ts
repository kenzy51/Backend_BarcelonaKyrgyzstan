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
export class StatusNewsInterceptor implements NestInterceptor {
  constructor(private readonly _newsRepository: AdminNewsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const ids = request.body.ids;
    if (!ids) throw new BadRequestException('Массив Ids пустой');
    ids.map(async (id: string) => {
      if (!(uuidValidate(id) && uuidVersion(id) === 4)) {
        throw new BadRequestException('Неверный UUIDv4 формат');
      }
      const news = await this._newsRepository.findById(id);
      if (!news) throw new NotFoundException('News Не найден');
    });

    return next.handle().pipe(
      map((data) => ({
        amount: data.length,
        news: data,
      })),
    );
  }

  async validateIds(ids: string[]): Promise<void> {
    const validationPromises = ids.map(async (id: string) => {
      if (!(uuidValidate(id) && uuidVersion(id) === 4)) {
        throw new BadRequestException('Неверный UUIDv4 формат');
      }
      const news = await this._newsRepository.findById(id);
      if (!news) throw new NotFoundException('News Не найден');
    });

    await Promise.all(validationPromises);
  }
}
