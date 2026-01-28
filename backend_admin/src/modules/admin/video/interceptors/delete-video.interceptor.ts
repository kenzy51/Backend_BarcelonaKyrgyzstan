import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminVideosRepository } from '@src/modules/admin/video/repositories';

@Injectable()
export class DeleteVideoInterceptor implements NestInterceptor {
  constructor(private readonly _videoRepository: AdminVideosRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const video = await this._videoRepository.findById(id);
    if (!video) throw new NotFoundException('Video Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'Video Deleted Successfully.',
      })),
    );
  }
}
