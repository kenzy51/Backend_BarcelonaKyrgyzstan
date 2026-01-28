import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { TrainersRepository } from '@modules/trainer/repositories';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class TrainersInterceptor implements NestInterceptor {
  constructor(private readonly _trainersRepository: TrainersRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);
    const trainer = await this._trainersRepository.findById(id);
    if (!trainer) throw new NotFoundException(errorNameEnum.TRAINER_NOT_FOUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        trainer,
      })),
    );
  }
}
