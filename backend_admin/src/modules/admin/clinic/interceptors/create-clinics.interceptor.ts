import {
  BadRequestException,
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminClinicsRepository } from '@modules/admin/clinic/repositories';
import { validateImages } from '@shared/utils';

@Injectable()
export class CreateClinicsInterceptor implements NestInterceptor {
  constructor(private readonly _clinicsRepository: AdminClinicsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const currentClinic = await this._clinicsRepository.find();
    if (currentClinic.length)
      throw new ConflictException('Table "Clinic" exists in the database');

    const images = request.body.images;
    if (images) await validateImages(images);

    const title = request.body.title;
    if (!title) throw new BadRequestException('Title должен быть передан');
    const clinicTitle = await this._clinicsRepository.findByTitle(title.ru);
    if (clinicTitle)
      throw new ConflictException('Clinic с таким title уже существует.');
    const clinic = await this._clinicsRepository.findByTitle(title.ru);
    if (clinic)
      throw new ConflictException('Clinic с таким title уже существует.');

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
