import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { CafesRepository } from '@modules/cafe/repositories';
import { errorNameEnum } from '@constants/error';
import { Request } from 'express';

@Injectable()
export class CafesInterceptor implements NestInterceptor {
  constructor(private readonly _cafesRepository: CafesRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request: Request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);
    const cafe = await this._cafesRepository.findById(Number(id));
    if (!cafe) throw new NotFoundException(errorNameEnum.CAFE_NOT_FPUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        cafe,
      })),
    );
  }
}
