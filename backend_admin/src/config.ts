import * as path from 'path';
import * as dotenv from 'dotenv';
import * as process from 'process';

dotenv.config();

export default () => ({
  port: parseInt(process.env.PORT, 10) || 3000,
  debug: process.env.DEBUG === 'true',
  production: process.env.NODE_ENV === 'production',
  defaultAdminEmail: 'admin@admin.com',
  jwt: {
    secretAccess: process.env.AUTH_JWT_SECRET_ACCESS || 'AbCdEfG53Gwcw1grbr',
    secretRefresh: process.env.AUTH_JWT_SECRET_REFRESH || 'Hiun23bbosifni',
    expiresInSeconds: process.env.AUTH_JWT_ACCESS_EXPIRY || 3000,
    refreshExpiresInSeconds: process.env.AUTH_JWT_REFRESH_EXPIRY || 6000,
  },
  throttle: {
    ttl: 5,
    limit: 30,
  },
  database: {
    type: 'postgres',
    host: process.env.DB_HOST || '127.0.0.1',
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'root',
    database: process.env.DB_NAME || 'barca',
    port: Number.parseInt(process.env.DB_PORT, 10),
    logging: ['warn', 'error', 'migration', 'schema'],
    migrationsTableName: 'migrations',
    migrations: [path.join('dist', '**', '*-migration.{js,ts}')],
    entities: [path.join('dist', '**', '*.entity.{js,ts}')],
    subscribers: [path.join('dist', '**', 'subscribers', '*.{js,ts}')],
    cli: {
      migrationsDir: path.join(__dirname, 'migrations'),
    },
    synchronize: process.env.DB_SYNCHRONIZE === 'true',
    migrationsRun: process.env.DB_MIGRATIONS_RUN === 'true',
  },
  redis: {
    connection: {
      host: process.env.REDIS_HOST || '127.0.0.1',
      port: process.env.REDIS_PORT || 6379,
      password: process.env.REDIS_PASSWORD || '',
    },
    jwtClient: process.env.REDIS_JWT_CLIENT || 'jwt',
    jwtRefreshClient: process.env.REDIS_JWT_REFRESH_CLIENT || 'jwt-refresh',
    expiresInSeconds:
      Number(process.env.TOKEN_EXPIRES_SECONDS) || 24 * 60 * 60 * 7,
    refreshExpiresInSeconds:
      Number(process.env.REFRESH_TOKEN_EXPIRES_SECONDS) || 24 * 60 * 60 * 7,
  },
  minio: {
    endPoint: process.env.MINIO_HOST,
    port: Number(process.env.MINIO_PORT),
    useSSL: process.env.MINIO_SSL === 'true' ? true : false,
    accessKey: process.env.MINIO_ACCESS,
    secretKey: process.env.MINIO_SECRET_KEY,
    bucket: process.env.MINIO_BUCKET,
    viewHost: process.env.MINIO_VIEW_HOST,
  },
  admin: {
    username: process.env.ADMIN_USERNAME || 'admintest',
    password: process.env.ADMIN_PASSWORD || 'pass1234',
  },
});
