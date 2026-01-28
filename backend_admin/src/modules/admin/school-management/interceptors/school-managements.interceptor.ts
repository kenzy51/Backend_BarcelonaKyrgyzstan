import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminSchoolManagementsRepository } from '@modules/admin/school-management/repositories';

@Injectable()
export class SchoolManagementsInterceptor implements NestInterceptor {
  constructor(
    private readonly _schoolManagementsRepository: AdminSchoolManagementsRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const schoolManagement =
      await this._schoolManagementsRepository.findById(id);
    if (!schoolManagement)
      throw new NotFoundException('School Management Не найден');

    return next.handle().pipe(
      map((data) => ({
        ...data,
        schoolManagement,
      })),
    );
  }
}
