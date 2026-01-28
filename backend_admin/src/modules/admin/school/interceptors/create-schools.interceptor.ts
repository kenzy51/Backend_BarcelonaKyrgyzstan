import {
  BadRequestException,
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminSchoolsRepository } from '@modules/admin/school/repositories';
import { validateImages } from '@shared/utils';

@Injectable()
export class CreateSchoolsInterceptor implements NestInterceptor {
  constructor(private readonly _schoolsRepository: AdminSchoolsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const currentSchool = await this._schoolsRepository.find();
    if (currentSchool.length)
      throw new ConflictException('Table "School" exists in the database');

    const images = request.body.images;
    if (images) await validateImages(images);

    const title = request.body.title;
    if (!title) throw new BadRequestException('Title должен быть передан');
    const schoolTitle = await this._schoolsRepository.findByTitle(title.ru);
    if (schoolTitle)
      throw new ConflictException('School с таким title уже существует.');
    const school = await this._schoolsRepository.findByTitle(title.ru);
    if (school)
      throw new ConflictException('School с таким title уже существует.');

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
