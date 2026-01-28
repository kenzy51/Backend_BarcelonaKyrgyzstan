import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminTrainersRepository } from '@src/modules/admin/trainer/repositories';
import { isIdValid } from '@utils/interceptor.utils';

@Injectable()
export class StatusTrainersInterceptor implements NestInterceptor {
  constructor(private readonly _trainersRepository: AdminTrainersRepository) {}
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
        trainers: data,
      })),
    );
  }

  async validateIds(ids: number[]): Promise<void> {
    const validationPromises = ids.map(async (id: number) => {
      if (!isIdValid(id)) {
        throw new BadRequestException('Id ${id} должен быть целым числом');
      }
      const trainer = await this._trainersRepository.findById(id);
      if (!trainer) {
        throw new NotFoundException('Trainers Не найден');
      }
    });

    await Promise.all(validationPromises);
  }
}
