import {
  BadRequestException,
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminClinicsRepository } from '@modules/admin/clinic/repositories';

@Injectable()
export class UpdateClinicsInterceptor implements NestInterceptor {
  constructor(private readonly _clinicsRepository: AdminClinicsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const clinic = await this._clinicsRepository.findById(id);
    if (!clinic) throw new NotFoundException('Clinic Не найден');
    const title = request.body.title;
    if (title) {
      const clinicTitle = await this._clinicsRepository.findByTitle(title.ru);
      if (clinicTitle)
        throw new ConflictException('Clinic с таким title уже существует.');
    }

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
