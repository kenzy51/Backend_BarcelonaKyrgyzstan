import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { CampsRepository } from '@modules/camp/repositories';
import { errorNameEnum } from '@constants/error';
import { Request } from 'express';

@Injectable()
export class CampsInterceptor implements NestInterceptor {
  constructor(private readonly _campsRepository: CampsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request: Request = context.switchToHttp().getRequest();

    const id = request.params.id;

    if (!id || id === 'null')
      throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);
    const camp = await this._campsRepository.findById(Number(id));
    if (!camp) throw new NotFoundException(errorNameEnum.CAMP_NOT_FOUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        camp,
      })),
    );
  }
}
