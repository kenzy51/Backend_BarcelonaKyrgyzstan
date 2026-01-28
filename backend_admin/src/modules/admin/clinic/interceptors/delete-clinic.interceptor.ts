import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminClinicsRepository } from '@src/modules/admin/clinic/repositories';

@Injectable()
export class DeleteClinicInterceptor implements NestInterceptor {
  constructor(private readonly _clinicRepository: AdminClinicsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const clinic = await this._clinicRepository.findById(id);
    if (!clinic) throw new NotFoundException('Clinic Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'Clinic Deleted Successfully.',
      })),
    );
  }
}
