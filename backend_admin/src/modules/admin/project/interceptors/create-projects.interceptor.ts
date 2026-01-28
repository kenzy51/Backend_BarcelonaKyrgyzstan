import {
  BadRequestException,
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminProjectsRepository } from '@modules/admin/project/repositories';
import { validateImages } from '@shared/utils';

@Injectable()
export class CreateProjectsInterceptor implements NestInterceptor {
  constructor(private readonly _projectsRepository: AdminProjectsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const images = request.body.images;
    if (images) await validateImages(images);

    const apartment_images = request.body.apartment_images;
    if (apartment_images) await validateImages(apartment_images);

    const title = request.body.title;
    if (!title) throw new BadRequestException('Title должен быть передан');
    const project = await this._projectsRepository.findByTitle(title.ru);
    if (project)
      throw new ConflictException('Project с таким title уже существует.');

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
