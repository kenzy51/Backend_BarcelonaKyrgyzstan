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

@Injectable()
export class ProjectBlocksInterceptor implements NestInterceptor {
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
    const projectBlocks = await this._projectBlocksRepository.findById(id);
    if (!projectBlocks) throw new NotFoundException('Project Blocks Не найден');

    return next.handle().pipe(
      map((data) => ({
        ...data,
        projectBlocks,
      })),
    );
  }
}
