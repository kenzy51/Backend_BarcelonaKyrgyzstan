import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminSocialNetworksRepository } from '@modules/admin/social-network/repositories';

@Injectable()
export class CreateSocialNetworksInterceptor implements NestInterceptor {
  constructor(
    private readonly _socialNetworksRepository: AdminSocialNetworksRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const title = request.body.title;
    if (!title) throw new BadRequestException('Title должен быть передан');

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
