import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminServiceItemsRepository } from '@modules/admin/service-item/repositories';

@Injectable()
export class CreateServiceItemsInterceptor implements NestInterceptor {
  constructor(
    private readonly _serviceItemsRepository: AdminServiceItemsRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
