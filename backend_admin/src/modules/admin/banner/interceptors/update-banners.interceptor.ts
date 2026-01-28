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
import { AdminBannersRepository } from '@modules/admin/banner/repositories';

@Injectable()
export class UpdateBannersInterceptor implements NestInterceptor {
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
    const title = request.body.title;
    if (title) {
      const bannerTitle = await this._bannersRepository.findByTitle(title);
      if (bannerTitle && bannerTitle.title !== title)
        throw new ConflictException('Banner с таким title уже существует.');
    }

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
