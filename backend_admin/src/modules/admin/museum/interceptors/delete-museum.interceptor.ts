import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminMuseumsRepository } from '@src/modules/admin/museum/repositories';

@Injectable()
export class DeleteMuseumInterceptor implements NestInterceptor {
  constructor(private readonly _museumRepository: AdminMuseumsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const museum = await this._museumRepository.findById(id);
    if (!museum) throw new NotFoundException('Museum Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'Museum Deleted Successfully.',
      })),
    );
  }
}
