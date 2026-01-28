import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminSchoolsRepository } from '@modules/admin/school/repositories';

@Injectable()
export class SchoolsInterceptor implements NestInterceptor {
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

    return next.handle().pipe(
      map((data) => ({
        ...data,
        school,
      })),
    );
  }
}
