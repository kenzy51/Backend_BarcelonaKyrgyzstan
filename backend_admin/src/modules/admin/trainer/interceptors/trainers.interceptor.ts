import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminTrainersRepository } from '@modules/admin/trainer/repositories';

@Injectable()
export class TrainersInterceptor implements NestInterceptor {
  constructor(private readonly _trainersRepository: AdminTrainersRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const trainer = await this._trainersRepository.findById(id);
    if (!trainer) throw new NotFoundException('Trainer Не найден');

    return next.handle().pipe(
      map((data) => ({
        ...data,
        trainer,
      })),
    );
  }
}
