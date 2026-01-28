import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { ChampionshipsRepository } from '@modules/championship/repositories';
import { errorNameEnum } from '@constants/error';
import { Request } from 'express';

@Injectable()
export class ChampionshipsInterceptor implements NestInterceptor {
  constructor(
    private readonly _championshipsRepository: ChampionshipsRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request: Request = context.switchToHttp().getRequest();

    const id = request.params.id;

    if (!id || id === 'null')
      throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);
    const championship = await this._championshipsRepository.findById(
      Number(id),
    );
    if (!championship)
      throw new NotFoundException(errorNameEnum.CHAMPIONSHIP_NOT_FOUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        championship,
      })),
    );
  }
}
