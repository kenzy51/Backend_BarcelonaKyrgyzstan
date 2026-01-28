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
import { AdminSchoolsRepository } from '@modules/admin/school/repositories';

@Injectable()
export class UpdateSchoolsInterceptor implements NestInterceptor {
  constructor(private readonly _schoolsRepository: AdminSchoolsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const school = await this._schoolsRepository.findById(id);
    if (!school) throw new NotFoundException('School Не найден');
    const title = request.body.title;
    if (title) {
      const schoolTitle = await this._schoolsRepository.findByTitle(title.ru);
      if (schoolTitle)
        throw new ConflictException('School с таким title уже существует.');
    }

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
