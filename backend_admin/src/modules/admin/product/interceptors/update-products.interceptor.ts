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
import { AdminProductsRepository } from '@modules/admin/product/repositories';
import { validateImages } from '@shared/utils';

@Injectable()
export class UpdateProductsInterceptor implements NestInterceptor {
  constructor(private readonly _productsRepository: AdminProductsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const product = await this._productsRepository.findById(id);
    if (!product) throw new NotFoundException('Product Не найден');
    const images = request.body.images;
    if (images) await validateImages(images);
    const name = request.body.name;
    if (name) {
      const productTitle = await this._productsRepository.findByName(name);
      if (productTitle)
        throw new ConflictException('Product с таким name уже существует.');
    }

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
