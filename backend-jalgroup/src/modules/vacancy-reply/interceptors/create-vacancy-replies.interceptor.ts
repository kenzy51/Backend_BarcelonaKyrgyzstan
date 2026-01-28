import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { VacancyRepliesRepository } from '@modules/vacancy-reply/repositories';
import { isEmail } from 'class-validator';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class CreateVacancyRepliesInterceptor implements NestInterceptor {
  constructor(
    private readonly _vacancyRepliesRepository: VacancyRepliesRepository,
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
      await this._vacancyRepliesRepository.isLastVacancyReplyOlderThanHalfMinute(
        email,
      );

      await this._vacancyRepliesRepository.findFiveVacancyReplies(email);
    }

    return next.handle().pipe(
      map((data) => ({
        ...data,
      })),
    );
  }
}
