import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminUsersRepository } from '@src/modules/admin/user/repositories';
import { isIdValid } from '@utils/interceptor.utils';

@Injectable()
export class StatusUsersInterceptor implements NestInterceptor {
  constructor(private readonly _usersRepository: AdminUsersRepository) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const ids = request.body.ids;
    if (!ids) throw new BadRequestException('Массив Ids пустой');
    await this.validateIds(ids);

    return next.handle().pipe(
      map((data) => ({
        amount: data.length,
        users: data,
      })),
    );
  }

  async validateIds(ids: number[]): Promise<void> {
    const validationPromises = ids.map(async (id: number) => {
      if (!isIdValid(id)) {
        throw new BadRequestException('Id ${id} должен быть целым числом');
      }
      const user = await this._usersRepository.findById(id);
      if (!user) {
        throw new NotFoundException('Users Не найден');
      }
    });

    await Promise.all(validationPromises);
  }
}
