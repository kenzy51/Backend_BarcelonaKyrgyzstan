import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminManagementsRepository } from '@src/modules/admin/management/repositories';
import { isIdValid } from '@utils/interceptor.utils';

@Injectable()
export class StatusManagementsInterceptor implements NestInterceptor {
  constructor(
    private readonly _managementsRepository: AdminManagementsRepository,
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
        managements: data,
      })),
    );
  }

  async validateIds(ids: number[]): Promise<void> {
    const validationPromises = ids.map(async (id: number) => {
      if (!isIdValid(id)) {
        throw new BadRequestException('Id ${id} должен быть целым числом');
      }
      const management = await this._managementsRepository.findById(id);
      if (!management) {
        throw new NotFoundException('Managements Не найден');
      }
    });

    await Promise.all(validationPromises);
  }
}
