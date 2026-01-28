import {
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminApartmentsRepository } from '@modules/admin/apartment/repositories';
import { validateImages } from '@shared/utils';

@Injectable()
export class CreateApartmentsInterceptor implements NestInterceptor {
  constructor(
    private readonly _apartmentsRepository: AdminApartmentsRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const images = request.body.images;
    if (images) await validateImages(images);

    const title = request.body.title;
    const apartment = await this._apartmentsRepository.findByTitle(title.ru);
    if (apartment)
      throw new ConflictException('Apartment с таким title уже существует.');

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
