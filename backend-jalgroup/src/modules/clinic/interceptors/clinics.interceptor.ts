import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { ClinicsRepository } from '@modules/clinic/repositories';
import { Request } from 'express';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class ClinicsInterceptor implements NestInterceptor {
  constructor(private readonly _clinicsRepository: ClinicsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request: Request = context.switchToHttp().getRequest();

    const id = request.params.id;

    if (!id) throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);

    const clinic = await this._clinicsRepository.findById(Number(id));
    if (!clinic) throw new NotFoundException(errorNameEnum.CLINIC_NOT_FOUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        clinic,
      })),
    );
  }
}
