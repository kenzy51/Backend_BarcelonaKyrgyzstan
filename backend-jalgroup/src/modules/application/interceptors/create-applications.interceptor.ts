import {
  BadRequestException,
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { ApplicationsRepository } from '@modules/application/repositories';
import { isEmail } from 'class-validator';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class CreateApplicationsInterceptor implements NestInterceptor {
  constructor(
    private readonly _applicationsRepository: ApplicationsRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const email = request.body.email;
    if (!isEmail(email))
      throw new BadRequestException(errorNameEnum.INVALID_EMAIL);
    const application = await this._applicationsRepository.findByEmail(email);
    if (application)
      throw new ConflictException(errorNameEnum.APPLICATION_SENT);

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
