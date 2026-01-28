import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminProductCollectionsRepository } from '@modules/admin/product-collection/repositories';

@Injectable()
export class DeleteProductCollectionsInterceptor implements NestInterceptor {
  constructor(
    private readonly _productCollectionsRepository: AdminProductCollectionsRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const product = await this._productCollectionsRepository.findById(id);
    if (!product) throw new NotFoundException('Product Collections Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'Product Collection Is Deleted Successfully.',
      })),
    );
  }
}
