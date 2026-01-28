import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminBannersRepository } from '@src/modules/admin/banner/repositories';

@Injectable()
export class DeleteBannerInterceptor implements NestInterceptor {
  constructor(private readonly _bannerRepository: AdminBannersRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const banner = await this._bannerRepository.findById(id);
    if (!banner) throw new NotFoundException('Banner Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'Banner Deleted Successfully.',
      })),
    );
  }
}
