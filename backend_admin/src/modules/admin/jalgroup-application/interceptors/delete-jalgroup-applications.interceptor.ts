import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminJalgroupApplicationsRepository } from '@modules/admin/jalgroup-application/repositories';

@Injectable()
export class DeleteJalgroupApplicationsInterceptor implements NestInterceptor {
  constructor(
    private readonly _jalgroupApplicationsRepository: AdminJalgroupApplicationsRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const application = await this._jalgroupApplicationsRepository.findById(id);
    if (!application)
      throw new NotFoundException('Jalgroup Applications Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'Jalgroup Application Is Deleted Successfully.',
      })),
    );
  }
}
