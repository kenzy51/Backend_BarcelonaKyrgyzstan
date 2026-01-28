import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminCampsRepository } from '@src/modules/admin/camp/repositories';

@Injectable()
export class DeleteCampInterceptor implements NestInterceptor {
  constructor(private readonly _campRepository: AdminCampsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const camp = await this._campRepository.findById(id);
    if (!camp) throw new NotFoundException('Camp Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'Camp Deleted Successfully.',
      })),
    );
  }
}
