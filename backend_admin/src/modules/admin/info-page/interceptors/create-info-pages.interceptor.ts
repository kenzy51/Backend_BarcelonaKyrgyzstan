import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminInfoPagesRepository } from '@modules/admin/info-page/repositories';

@Injectable()
export class CreateInfoPagesInterceptor implements NestInterceptor {
  constructor(
    private readonly _infoPagesRepository: AdminInfoPagesRepository,
  ) {}
  async intercept(
    _: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
