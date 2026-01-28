import * as path from 'path';
import * as dotenv from 'dotenv';
import * as process from 'process';

dotenv.config();

export default () => ({
  port: parseInt(process.env.PORT, 10) || 3000,
  cookie: {
    domain: process.env.COOKIE_DOMAIN,
  },
  jwt: {
    secretAccess: process.env.AUTH_JWT_SECRET_ACCESS || 'AbCdEfG53Gwcw1grbr',
    secretRefresh: process.env.AUTH_JWT_SECRET_REFRESH || 'YUgbu783ghboi991j',
    field: process.env.AUTH_JWT_FIELD || 'token',
    expiresInSeconds:
      Number(process.env.ACCESS_TOKEN_EXPIRES_SECONDS) || 24 * 60 * 60 * 7,
    refreshExpiresInSeconds:
      Number(process.env.REFRESH_TOKEN_EXPIRES_SECONDS) || 24 * 60 * 60 * 7,
  },
  production: process.env.NODE_ENV === 'production',
  google: {
    clientID: process.env.GOOGLE_APP_ID,
    clientSecret: process.env.GOOGLE_APP_SECRET,
  },
  yandex: {
    clientID: process.env.YANDEX_CLIENT_ID,
    clientSecret: process.env.YANDEX_CLIENT_SECRET,
  },
  faceebook: {
    clientID: process.env.FACEBOOK_CLIENT_ID,
    clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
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
    migrations: [path.join('dist', '**', '*-migration.js')],
    entities: [path.join('dist', '**', '*.entity.js')],
    subscribers: [path.join('dist', '**', 'subscribers', '*.js')],
    cli: {
      migrationsDir: path.join(__dirname, 'migrations'),
    },
    synchronize: false,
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
      Number(process.env.ACCESS_TOKEN_EXPIRES_SECONDS) || 24 * 60 * 60 * 7,
    refreshExpiresInSeconds:
      Number(process.env.REFRESH_TOKEN_EXPIRES_SECONDS) || 24 * 60 * 60 * 7,
  },
  cors: {
    origin: (origin, callback) => {
      const client_origin = process.env.CLIENT_ORIGIN;
      if (client_origin === '*' || !client_origin) {
        callback(null, true);
      } else {
        const regex = new RegExp(
          `^https?:\/\/([a-zA-Z0-9-]+\\.)*${process.env.CLIENT_ORIGIN}$`,
        );

        if (!origin || regex.test(origin)) {
          callback(null, true);
        } else {
          callback(new Error('Not allowed by CORS'));
        }
      }
    },
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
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
});
