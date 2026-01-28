import {
  BadRequestException,
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminProjectsRepository } from '@modules/admin/project/repositories';
import { validateImages } from '@shared/utils';

@Injectable()
export class UpdateProjectsInterceptor implements NestInterceptor {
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
    const title = request.body.title;
    if (title) {
      const projectTitle = await this._projectsRepository.findByTitle(title.ru);
      if (projectTitle)
        throw new ConflictException('Project с таким title уже существует.');
    }

    const images = request.body.images;
    if (images) await validateImages(images);

    const apartment_images = request.body.apartment_images;
    if (apartment_images) await validateImages(apartment_images);

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
