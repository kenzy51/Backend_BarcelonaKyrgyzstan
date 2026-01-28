import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminProjectsRepository } from '@modules/admin/project/repositories';

@Injectable()
export class ProjectsInterceptor implements NestInterceptor {
  constructor(private readonly _projectsRepository: AdminProjectsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const project = await this._projectsRepository.findById(id);
    if (!project) throw new NotFoundException('Project Не найден');

    return next.handle().pipe(
      map((data) => ({
        ...data,
        project,
      })),
    );
  }
}
