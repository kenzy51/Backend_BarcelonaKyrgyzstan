import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminBannersRepository } from '@modules/admin/banner/repositories';

@Injectable()
export class BannersInterceptor implements NestInterceptor {
  constructor(private readonly _bannersRepository: AdminBannersRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const banner = await this._bannersRepository.findById(id);
    if (!banner) throw new NotFoundException('Banner Не найден');

    return next.handle().pipe(
      map((data) => ({
        ...data,
        banner,
      })),
    );
  }
}
