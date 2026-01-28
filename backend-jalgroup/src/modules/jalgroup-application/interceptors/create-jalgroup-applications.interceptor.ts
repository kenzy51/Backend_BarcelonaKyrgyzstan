import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { JalgroupApplicationsRepository } from '@modules/jalgroup-application/repositories';
import { isEmail } from 'class-validator';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class CreateJalgroupApplicationsInterceptor implements NestInterceptor {
  constructor(
    private readonly _jalgroupApplicationsRepository: JalgroupApplicationsRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const email = request.body.email;
    if (email) {
      if (!isEmail(email))
        throw new BadRequestException(errorNameEnum.INVALID_EMAIL);
      await this._jalgroupApplicationsRepository.isLastJalgroupApplicationOlderThanHalfMinute(
        email,
      );

      await this._jalgroupApplicationsRepository.findFiveJalgroupApplications(
        email,
      );
    }

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
