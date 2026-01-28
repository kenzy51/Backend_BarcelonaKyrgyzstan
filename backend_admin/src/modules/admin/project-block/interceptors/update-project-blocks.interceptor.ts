import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminProjectBlocksRepository } from '@modules/admin/project-block/repositories';
import { validateImages } from '@shared/utils';

@Injectable()
export class UpdateProjectBlocksInterceptor implements NestInterceptor {
  constructor(
    private readonly _projectBlocksRepository: AdminProjectBlocksRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const projectBlock = await this._projectBlocksRepository.findById(id);
    if (!projectBlock) throw new NotFoundException('Project Blocks Не найден');

    const images = request.body.images;
    if (images) await validateImages(images);

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
