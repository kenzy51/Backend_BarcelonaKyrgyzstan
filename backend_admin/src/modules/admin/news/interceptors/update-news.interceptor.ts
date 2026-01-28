import {
  BadRequestException,
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { AdminNewsRepository } from '@src/modules/admin/news/repositories';
import { validate as uuidValidate, version as uuidVersion } from 'uuid';

@Injectable()
export class UpdateNewsInterceptor implements NestInterceptor {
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
    const title = request.body.title;
    if (title) {
      const newsTitle = await this._newsRepository.findByTitle(title.ru);
      if (newsTitle)
        throw new ConflictException('News с таким title уже существует.');
    }

    return next.handle().pipe();
  }
}
