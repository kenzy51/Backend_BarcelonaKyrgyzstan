import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { ApartmentsRepository } from '@modules/apartment/repositories';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class ApartmentsInterceptor implements NestInterceptor {
  constructor(private readonly _apartmentsRepository: ApartmentsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);
    const apartment = await this._apartmentsRepository.findById(id);
    if (!apartment)
      throw new NotFoundException(errorNameEnum.APARTMENT_NOT_FOUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        apartment,
      })),
    );
  }
}
