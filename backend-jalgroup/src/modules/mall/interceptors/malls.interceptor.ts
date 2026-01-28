import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { MallsRepository } from '@modules/mall/repositories';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class MallsInterceptor implements NestInterceptor {
  constructor(private readonly _mallsRepository: MallsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);
    const mall = await this._mallsRepository.findById(id);
    if (!mall) throw new NotFoundException(errorNameEnum.MALL_NOT_FOUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        mall,
      })),
    );
  }
}
