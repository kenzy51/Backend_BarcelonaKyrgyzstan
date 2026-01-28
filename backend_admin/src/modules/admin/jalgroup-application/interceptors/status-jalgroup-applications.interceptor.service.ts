import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminJalgroupApplicationsRepository } from '@src/modules/admin/jalgroup-application/repositories';
import { isIdValid } from '@utils/interceptor.utils';

@Injectable()
export class StatusJalgroupApplicationsInterceptor implements NestInterceptor {
  constructor(
    private readonly _jalgroupApplicationsRepository: AdminJalgroupApplicationsRepository,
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
      const application =
        await this._jalgroupApplicationsRepository.findById(id);
      if (!application) {
        throw new NotFoundException('Jalgroup Applications Не найден');
      }
    });

    await Promise.all(validationPromises);
  }
}
