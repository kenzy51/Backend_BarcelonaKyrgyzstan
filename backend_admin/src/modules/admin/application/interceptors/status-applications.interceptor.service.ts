import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminApplicationsRepository } from '@src/modules/admin/application/repositories';
import { isIdValid } from '@utils/interceptor.utils';

@Injectable()
export class StatusApplicationsInterceptor implements NestInterceptor {
  constructor(
    private readonly _applicationsRepository: AdminApplicationsRepository,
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
        applications: data,
      })),
    );
  }

  async validateIds(ids: number[]): Promise<void> {
    const validationPromises = ids.map(async (id: number) => {
      if (!isIdValid(id)) {
        throw new BadRequestException('Id ${id} должен быть целым числом');
      }
      const application = await this._applicationsRepository.findById(id);
      if (!application) {
        throw new NotFoundException('Applications Не найден');
      }
    });

    await Promise.all(validationPromises);
  }
}
