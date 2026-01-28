import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import config from '@src/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { RedisModule } from '@liaoliaots/nestjs-redis';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminModule } from '@src/modules/admin/admin.module';
import { MailModule } from '@modules/core/mail/mail.module';
import { MinioModule } from '@modules/core/minio/minio.module';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [config],
    }),
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60,
          limit: 10,
        },
      ],
    }),
    RedisModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => {
        const connection = configService.get('redis.connection');
        return {
          config: [
            { ...connection, namespace: configService.get('redis.jwtClient') },
            {
              ...connection,
              namespace: configService.get('redis.jwtRefreshClient'),
            },
          ],
        };
      },
      inject: [ConfigService],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) =>
        configService.get('database'),
      inject: [ConfigService],
    }),
    AdminModule,
    MailModule,
    MinioModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
