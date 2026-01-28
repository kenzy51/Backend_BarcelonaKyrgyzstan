// translation.interceptor.ts
import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { LanguageTypes } from '@shared/enums';
import { languageMapper } from '@utils/index';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class TranslationInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const lang: LanguageTypes | undefined =
      request.headers['accept-language']?.toString();
    return next.handle().pipe(
      map((data) => {
        return languageMapper(data, lang);
      }),
    );
  }
}
