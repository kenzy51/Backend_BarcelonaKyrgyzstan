import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminManagementsRepository } from '@modules/admin/management/repositories';

@Injectable()
export class DeleteManagementsInterceptor implements NestInterceptor {
  constructor(
    private readonly _managementsRepository: AdminManagementsRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const management = await this._managementsRepository.findById(id);
    if (!management) throw new NotFoundException('Managements Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'Management Is Deleted Successfully.',
      })),
    );
  }
}
