import {
  BadRequestException,
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminProductsRepository } from '@modules/admin/product/repositories';
import { validateImages } from '@shared/utils';

@Injectable()
export class CreateProductsInterceptor implements NestInterceptor {
  constructor(private readonly _productsRepository: AdminProductsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const images = request.body.images;
    if (!images) throw new BadRequestException('Images должны быть переданы');
    await validateImages(images);

    const name = request.body.name;
    if (!name) throw new BadRequestException('Name должно быть передано');
    const product = await this._productsRepository.findByName(name.ru);
    if (product)
      throw new ConflictException('Product с таким name уже существует.');
    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
