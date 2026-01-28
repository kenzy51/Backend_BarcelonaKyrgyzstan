import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminServiceItemsRepository } from '@modules/admin/service-item/repositories';

@Injectable()
export class ServiceItemsInterceptor implements NestInterceptor {
  constructor(
    private readonly _serviceItemsRepository: AdminServiceItemsRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const serviceItem = await this._serviceItemsRepository.findById(id);
    if (!serviceItem) throw new NotFoundException('Service Item Не найден');

    return next.handle().pipe(
      map((data) => ({
        ...data,
        serviceItem,
      })),
    );
  }
}
