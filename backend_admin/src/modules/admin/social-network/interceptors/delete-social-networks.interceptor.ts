import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminSocialNetworksRepository } from '@modules/admin/social-network/repositories';

@Injectable()
export class DeleteSocialNetworksInterceptor implements NestInterceptor {
  constructor(
    private readonly _socialNetworksRepository: AdminSocialNetworksRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const socialNetwork = await this._socialNetworksRepository.findById(id);
    if (!socialNetwork)
      throw new NotFoundException('Social Networks Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'Social Network Is Deleted Successfully.',
      })),
    );
  }
}
