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
import { AdminMuseumsRepository } from '@modules/admin/museum/repositories';

@Injectable()
export class UpdateMuseumsInterceptor implements NestInterceptor {
  constructor(private readonly _museumsRepository: AdminMuseumsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const museum = await this._museumsRepository.findById(id);
    if (!museum) throw new NotFoundException('Museum Не найден');
    const title = request.body.title;
    if (title) {
      const museumTitle = await this._museumsRepository.findByTitle(title.ru);
      if (museumTitle)
        throw new ConflictException('Museum с таким title уже существует.');
    }

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
