import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { ProjectBlocksRepository } from '@modules/project-block/repositories';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class ProjectBlockInterceptor implements NestInterceptor {
  constructor(
    private readonly _projectBlocksRepository: ProjectBlocksRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);
    const projectBlock = await this._projectBlocksRepository.findById(id);
    if (!projectBlock)
      throw new NotFoundException(errorNameEnum.PROJECT_BLOCK_NOT_FOUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        projectBlock,
      })),
    );
  }
}
