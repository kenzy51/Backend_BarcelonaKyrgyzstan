import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminMuseumsRepository } from '@modules/admin/museum/repositories';

@Injectable()
export class MuseumsInterceptor implements NestInterceptor {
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

    return next.handle().pipe(
      map((data) => ({
        ...data,
        museum,
      })),
    );
  }
}
