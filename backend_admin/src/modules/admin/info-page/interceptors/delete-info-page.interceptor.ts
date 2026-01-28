import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminInfoPagesRepository } from '@src/modules/admin/info-page/repositories';

@Injectable()
export class DeleteInfoPageInterceptor implements NestInterceptor {
  constructor(private readonly _infoPageRepository: AdminInfoPagesRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const infoPage = await this._infoPageRepository.findById(id);
    if (!infoPage) throw new NotFoundException('Info Page Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'Info Page Deleted Successfully.',
      })),
    );
  }
}
