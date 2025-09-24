import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  HttpStatus,
} from '@nestjs/common';
import { Observable, map } from 'rxjs';
@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, any> {
  intercept(context: ExecutionContext, next: CallHandler<T>): Observable<any> {
    const ctx = context.switchToHttp();
    const response = ctx.getResponse();

    return next.handle().pipe(
      map((data) => {

        if (data && typeof data === 'object' && 'data' in data && 'total' in data) {
          return {
            success: true,
            statusCode: response.statusCode || HttpStatus.OK,
            message: 'Success',
            ...data,
          };
        }

        return {
          success: true,
          statusCode: response.statusCode || HttpStatus.OK,
          message: 'Success',
          data: data ?? [],
        };
      }),
    );
  }
}
