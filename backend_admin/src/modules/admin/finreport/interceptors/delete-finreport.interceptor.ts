import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminFinreportsRepository } from '@src/modules/admin/finreport/repositories';

@Injectable()
export class DeleteFinreportInterceptor implements NestInterceptor {
  constructor(
    private readonly _finreportRepository: AdminFinreportsRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const finreport = await this._finreportRepository.findById(id);
    if (!finreport) throw new NotFoundException('Finreport Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'Finreport Deleted Successfully.',
      })),
    );
  }
}
