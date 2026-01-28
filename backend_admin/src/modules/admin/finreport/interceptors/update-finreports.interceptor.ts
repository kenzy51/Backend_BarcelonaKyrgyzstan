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
import { AdminFinreportsRepository } from '@modules/admin/finreport/repositories';

@Injectable()
export class UpdateFinreportsInterceptor implements NestInterceptor {
  constructor(
    private readonly _finreportsRepository: AdminFinreportsRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const finreport = await this._finreportsRepository.findById(id);
    if (!finreport) throw new NotFoundException('Finreport Не найден');
    const title = request.body.title;
    if (title) {
      const finreportTitle = await this._finreportsRepository.findByTitle(
        title.ru,
      );
      if (finreportTitle)
        throw new ConflictException('Finreport с таким title уже существует.');
    }

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
