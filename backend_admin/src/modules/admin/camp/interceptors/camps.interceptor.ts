import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminCampsRepository } from '@modules/admin/camp/repositories';

@Injectable()
export class CampsInterceptor implements NestInterceptor {
  constructor(private readonly _campsRepository: AdminCampsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const camp = await this._campsRepository.findById(id);
    if (!camp) throw new NotFoundException('Camp Не найден');

    return next.handle().pipe(
      map((data) => ({
        ...data,
        camp,
      })),
    );
  }
}
