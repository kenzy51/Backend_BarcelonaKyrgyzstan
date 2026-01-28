import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { ManagementsRepository } from '@modules/management/repositories';
import { ManagementsStatuses } from '@shared/enums';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class ManagementsInterceptor implements NestInterceptor {
  constructor(private readonly _managementsRepository: ManagementsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);
    const management = await this._managementsRepository.findById(id);
    if (!management || management.status !== ManagementsStatuses.active)
      throw new NotFoundException(errorNameEnum.MANAGEMENT_NOT_FOUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        management,
      })),
    );
  }
}
