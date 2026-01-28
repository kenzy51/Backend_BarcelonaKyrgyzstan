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
import { AdminApartmentsRepository } from '@modules/admin/apartment/repositories';

@Injectable()
export class UpdateApartmentsInterceptor implements NestInterceptor {
  constructor(
    private readonly _apartmentsRepository: AdminApartmentsRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const apartment = await this._apartmentsRepository.findById(id);
    if (!apartment) throw new NotFoundException('Apartment Не найден');
    const title = request.body.title;
    if (title) {
      const apartmentTitle = await this._apartmentsRepository.findByTitle(
        title.ru,
      );
      if (apartmentTitle)
        throw new ConflictException('Apartment с таким title уже существует.');
    }

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
