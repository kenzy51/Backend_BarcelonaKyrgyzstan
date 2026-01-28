import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { ProjectsRepository } from '@modules/project/repositories';
import { ProjectStatuses } from '@shared/enums';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class ProjectsInterceptor implements NestInterceptor {
  constructor(private readonly _projectsRepository: ProjectsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);
    const project = await this._projectsRepository.findById(id);
    if (!project || project.status !== ProjectStatuses.active)
      throw new NotFoundException(errorNameEnum.PROJECT_NOT_FOUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        project,
      })),
    );
  }
}
