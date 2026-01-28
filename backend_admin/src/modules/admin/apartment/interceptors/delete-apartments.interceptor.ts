import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminApartmentsRepository } from '@modules/admin/apartment/repositories';

@Injectable()
export class DeleteApartmentsInterceptor implements NestInterceptor {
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
    if (!apartment) throw new NotFoundException('Apartments Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'Apartment Is Deleted Successfully.',
      })),
    );
  }
}
