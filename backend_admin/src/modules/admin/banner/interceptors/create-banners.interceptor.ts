import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminBannersRepository } from '@modules/admin/banner/repositories';

@Injectable()
export class CreateBannersInterceptor implements NestInterceptor {
  constructor(private readonly _bannersRepository: AdminBannersRepository) {}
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
