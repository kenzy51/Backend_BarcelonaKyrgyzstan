import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { FinreportsRepository } from '@modules/finreport/repositories';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class FinreportsInterceptor implements NestInterceptor {
  constructor(private readonly _finreportsRepository: FinreportsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);
    const finreport = await this._finreportsRepository.findById(id);
    if (!finreport)
      throw new NotFoundException(errorNameEnum.FINREPORT_NOT_FOUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        finreport,
      })),
    );
  }
}
