import {
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminProjectBlocksRepository } from '@modules/admin/project-block/repositories';
import { validateImages } from '@shared/utils';
import { ProjectBlockNames } from '@shared/enums';

@Injectable()
export class CreateProjectBlocksInterceptor implements NestInterceptor {
  constructor(
    private readonly _projectBlocksRepository: AdminProjectBlocksRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const block_name = request.body?.block_name;
    const project_id = request.body?.projectId;
    if (ProjectBlockNames[block_name]) {
      const projectBlock =
        await this._projectBlocksRepository.findByName(block_name);
      if (projectBlock && projectBlock.project.id === project_id)
        throw new ConflictException(
          'Project Blocks с таким name уже существует.',
        );
      const images = request.body.images;
      if (images) await validateImages(images);
    }
    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
