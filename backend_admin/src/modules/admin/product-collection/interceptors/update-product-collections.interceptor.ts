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
import { AdminProductCollectionsRepository } from '@modules/admin/product-collection/repositories';

@Injectable()
export class UpdateProductCollectionsInterceptor implements NestInterceptor {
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
    const productCollection =
      await this._productCollectionsRepository.findById(id);
    if (!productCollection)
      throw new NotFoundException('Product Collections Не найден');

    const name = request.body.name;
    const projectCollection =
      await this._productCollectionsRepository.findByName(name.ru);
    if (projectCollection)
      throw new ConflictException(
        'Product Collections с таким name уже существует.',
      );

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
