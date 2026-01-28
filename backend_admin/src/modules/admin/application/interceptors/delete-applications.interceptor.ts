import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminApplicationsRepository } from '@modules/admin/application/repositories';

@Injectable()
export class DeleteApplicationsInterceptor implements NestInterceptor {
  constructor(
    private readonly _applicationsRepository: AdminApplicationsRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const application = await this._applicationsRepository.findById(id);
    if (!application) throw new NotFoundException('Applications Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'Application Is Deleted Successfully.',
      })),
    );
  }
}
