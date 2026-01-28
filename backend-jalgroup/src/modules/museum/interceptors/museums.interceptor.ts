import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { MuseumsRepository } from '@modules/museum/repositories';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class MuseumsInterceptor implements NestInterceptor {
  constructor(private readonly _museumsRepository: MuseumsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);
    const museum = await this._museumsRepository.findById(id);
    if (!museum) throw new NotFoundException(errorNameEnum.MUSEUM_NOT_FOUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        museum,
      })),
    );
  }
}
