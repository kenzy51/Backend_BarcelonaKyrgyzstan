import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminAdminsRepository } from '@modules/admin/admin/repositories';

@Injectable()
export class DeleteAdminsInterceptor implements NestInterceptor {
  constructor(private readonly _adminsRepository: AdminAdminsRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const admin = await this._adminsRepository.findById(id);
    if (!admin) throw new NotFoundException('Admins Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'Admin Is Deleted Successfully.',
      })),
    );
  }
}
