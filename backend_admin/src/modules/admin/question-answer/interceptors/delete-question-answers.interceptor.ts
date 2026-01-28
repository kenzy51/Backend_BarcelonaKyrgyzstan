import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { AdminQuestionAnswersRepository } from '@modules/admin/question-answer/repositories';

@Injectable()
export class DeleteQuestionAnswersInterceptor implements NestInterceptor {
  constructor(
    private readonly _questionAnswersRepository: AdminQuestionAnswersRepository,
  ) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const id = request.params.id;
    if (!id || id === 'null')
      throw new BadRequestException('Id должен быть передан');
    const questionAnswer = await this._questionAnswersRepository.findById(id);
    if (!questionAnswer)
      throw new NotFoundException('Question-Answers Не найден');

    return next.handle().pipe(
      map(() => ({
        message: 'Question-Answer Is Deleted Successfully.',
      })),
    );
  }
}
