import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminSchoolManagementsRepository } from '@src/modules/admin/school-management/repositories';
import { isIdValid } from '@utils/interceptor.utils';

@Injectable()
export class StatusSchoolManagementsInterceptor implements NestInterceptor {
  constructor(
    private readonly _schoolManagementsRepository: AdminSchoolManagementsRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const ids = request.body.ids;
    if (!ids) throw new BadRequestException('Массив Ids пустой');
    await this.validateIds(ids);

    return next.handle().pipe(
      map((data) => ({
        amount: data.length,
        schoolManagements: data,
      })),
    );
  }

  async validateIds(ids: number[]): Promise<void> {
    const validationPromises = ids.map(async (id: number) => {
      if (!isIdValid(id)) {
        throw new BadRequestException('Id ${id} должен быть целым числом');
      }
      const schoolManagement =
        await this._schoolManagementsRepository.findById(id);
      if (!schoolManagement) {
        throw new NotFoundException('School Managements Не найден');
      }
    });

    await Promise.all(validationPromises);
  }
}
