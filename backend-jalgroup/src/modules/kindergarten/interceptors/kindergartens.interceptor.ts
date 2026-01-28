import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { KindergartensRepository } from '@modules/kindergarten/repositories';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class KindergartensInterceptor implements NestInterceptor {
  constructor(
    private readonly _kindergartensRepository: KindergartensRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);
    const kindergarten = await this._kindergartensRepository.findById(id);
    if (!kindergarten)
      throw new NotFoundException(errorNameEnum.KINDERGARTEN_NOT_FOUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        kindergarten,
      })),
    );
  }
}
