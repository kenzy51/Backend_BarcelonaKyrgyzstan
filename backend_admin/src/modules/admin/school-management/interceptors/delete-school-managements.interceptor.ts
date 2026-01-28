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
export class DeleteSchoolManagementsInterceptor implements NestInterceptor {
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
    const schoolSchoolManagement =
      await this._schoolManagementsRepository.findById(id);
    if (!schoolSchoolManagement)
      throw new NotFoundException('School Managements Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'School Management Is Deleted Successfully.',
      })),
    );
  }
}
