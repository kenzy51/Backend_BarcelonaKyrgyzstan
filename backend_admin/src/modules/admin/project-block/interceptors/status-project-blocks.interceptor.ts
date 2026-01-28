import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminProjectBlocksRepository } from '@src/modules/admin/project-block/repositories';

@Injectable()
export class StatusProjectBlocksInterceptor implements NestInterceptor {
  constructor(
    private readonly _projectBlocksRepository: AdminProjectBlocksRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const ids = request.body.ids;
    if (!ids) throw new BadRequestException('Массив Ids пустой');
    ids.map(async (id: number) => {
      const projectBlocks = await this._projectBlocksRepository.findById(id);
      if (!projectBlocks)
        throw new NotFoundException('Project Blocks Не найден');
    });

    return next.handle().pipe(
      map((data) => ({
        amount: data.length,
        projectBlocks: data,
      })),
    );
  }
}
