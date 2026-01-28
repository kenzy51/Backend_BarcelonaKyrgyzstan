import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { BannersRepository } from '@modules/banner/repositories';
import { errorNameEnum } from '@constants/error';
import { Request } from 'express';

@Injectable()
export class BannersInterceptor implements NestInterceptor {
  constructor(private readonly _bannersRepository: BannersRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request: Request = context.switchToHttp().getRequest();
    const id = request.params.id;

    if (!id || id === 'null')
      throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);
    const banner = await this._bannersRepository.findById(Number(id));
    if (!banner) throw new NotFoundException(errorNameEnum.BANNER_NOT_FOUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        banner,
      })),
    );
  }
}
