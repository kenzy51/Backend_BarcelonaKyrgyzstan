import { errorMesagges, errorNameEnum } from '@constants/error';
import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  Logger,
} from '@nestjs/common';
import { LanguageTypes } from '@shared/enums';
import { languageMapper } from '@utils/index';
import { isObject, isString } from 'class-validator';
import { Request, Response } from 'express';

@Catch(HttpException)
export class HttpErrorFilter implements ExceptionFilter {
  constructor(private logger: Logger) {}

  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();
    let status = exception.getStatus();
    let exceptionResponse = exception.getResponse();

    const locale = request.headers['accept-language']?.slice(0, 2) || 'ru';

    if (isString(exceptionResponse) && errorMesagges[exceptionResponse]) {
      exceptionResponse = errorMesagges[exceptionResponse][locale];
    } else if (isObject(exceptionResponse)) {
      if (exceptionResponse['response']) {
        status = exceptionResponse['status'];
        exceptionResponse = exceptionResponse['response'];
      }

      if (Array.isArray(exceptionResponse['message'])) {
        exceptionResponse['message'] = exceptionResponse['message'].map(
          (el: errorNameEnum) => {
            if (errorMesagges[el]) {
              const error = { message: errorMesagges[el] };
              return languageMapper(error, locale as LanguageTypes).message;
            }
            return el;
          },
        );
      }

      if (exceptionResponse['name'] && exceptionResponse['info']) {
        exceptionResponse = errorMesagges[exceptionResponse['name']](
          exceptionResponse['info'],
        )[locale];
      }

      if (errorMesagges[exceptionResponse['message']]) {
        exceptionResponse = errorMesagges[exceptionResponse['message']][locale];
      }
    }

    const errorResponse = {
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      message:
        exceptionResponse?.['message'] ||
        exceptionResponse ||
        'Internal Server Error',
    };
    this.logger.error(errorResponse);
    response.status(status).json(errorResponse);
  }
}
