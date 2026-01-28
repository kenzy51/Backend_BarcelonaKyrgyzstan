import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { QuestionAnswersRepository } from '@modules/question-answer/repositories';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class QuestionAnswersInterceptor implements NestInterceptor {
  constructor(
    private readonly _questionAnswersRepository: QuestionAnswersRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException(errorNameEnum.ID_MUST_BE_PROVIDED);
    const questionAnswer = await this._questionAnswersRepository.findById(id);
    if (!questionAnswer)
      throw new NotFoundException(errorNameEnum.QUESTION_ANSWER_NOT_FOUND);

    return next.handle().pipe(
      map((data) => ({
        ...data,
        questionAnswer,
      })),
    );
  }
}
