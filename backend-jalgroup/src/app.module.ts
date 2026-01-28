import { ConfigModule, ConfigService } from '@nestjs/config';
import { RedisModule } from '@liaoliaots/nestjs-redis';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { Module } from '@nestjs/common';
import config from '@src/config';
import {
  ProductCategoryModule,
  ManagementModule,
  ProjectsModule,
  CommentsModule,
  ProductModule,
  FundersModule,
  TrainerModule,
  NewsModules,
  AuthModule,
  UserModule,
  MailModule,
  CafesModule,
  KindergartensModule,
  MallsModule,
  MuseumsModule,
  ApplicationsModule,
  HotelsModule,
  SocialNetworksModule,
  ProductCollectionModule,
  OrdersModule,
  VacanciesModule,
  JalgroupApplicationModule,
  ProjectBlocksModule,
  VacancyReplyModule,
  SchoolsModule,
  SchoolManagementModule,
  TheProjectModule,
  ContactModule,
  ApartmentsModule,
  CampsModule,
  ExperienceMainpagesModule,
  BannersModule,
  ServicesModule,
} from '@src/modules';
import { InfoPagesModule } from '@modules/info-page/info-page.module';
import { QuestionAnswersModule } from '@modules/question-answer/question-answer.module';
import { ClinicsModule } from '@modules/clinic/clinic.module';
import { ChampionshipsModule } from '@modules/championship/championship.module';
import { FinreportsModule } from '@modules/finreport/finreport.module';
import { MinioModule } from './modules/minio/minio.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [config],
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
      dataSourceFactory: async (options) => {
        if (!options) {
          throw new Error('Could not connect to DB - empty options');
        }

        return await new DataSource(options).initialize();
      },
      inject: [ConfigService],
    }),
    AuthModule,
    UserModule,
    ProductCategoryModule,
    ManagementModule,
    CommentsModule,
    ProjectsModule,
    ProductModule,
    TrainerModule,
    FundersModule,
    NewsModules,
    MailModule,
    CafesModule,
    HotelsModule,
    KindergartensModule,
    MallsModule,
    MuseumsModule,
    ApplicationsModule,
    SocialNetworksModule,
    ProductCollectionModule,
    OrdersModule,
    VacanciesModule,
    JalgroupApplicationModule,
    ProjectBlocksModule,
    ApartmentsModule,
    VacancyReplyModule,
    SchoolsModule,
    SchoolManagementModule,
    CampsModule,
    ExperienceMainpagesModule,
    BannersModule,
    TheProjectModule,
    ServicesModule,
    ContactModule,
    InfoPagesModule,
    QuestionAnswersModule,
    ClinicsModule,
    ChampionshipsModule,
    FinreportsModule,
    MinioModule,
  ],
})
export class AppModule {}
