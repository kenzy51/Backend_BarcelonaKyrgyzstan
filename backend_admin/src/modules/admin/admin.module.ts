import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { MinioModule } from '../core/minio/minio.module';
import { AdminAuthController } from '@src/modules/admin/auth/controllers';
import { AdminAuthService } from '@src/modules/admin/auth/services';
import { AdminNewsController } from '@src/modules/admin/news/controllers/admin-news.controller';
import {
  AdminEntity,
  ApartmentEntity,
  ApplicationEntity,
  BannerEntity,
  CafeEntity,
  CampEntity,
  ExperienceMainpageEntity,
  HotelEntity,
  JalgroupApplicationEntity,
  KindergartenEntity,
  MallEntity,
  ManagementEntity,
  MuseumEntity,
  NewsEntity,
  OrderEntity,
  ProductCategoryEntity,
  ProductCollectionEntity,
  ProductEntity,
  ProjectBlockEntity,
  ProjectEntity,
  SchoolEntity,
  SchoolManagementEntity,
  ServiceItemEntity,
  SocialNetworkEntity,
  TrainerEntity,
  UserEntity,
  VacancyEntity,
  VacancyReplyEntity,
  TheProjectEntity,
  VideoEntity,
  ContactEntity,
  InfoPageEntity,
  QuestionAnswerEntity,
  ClinicEntity,
  ChampionshipEntity,
  FinreportEntity,
  BannerLangRelationEntity,
  VideoLangRelationEntity,
} from '@src/entities';
import { AdminNewsRepository } from '@src/modules/admin/news/repositories';
import { AdminTrainersController } from '@modules/admin/trainer/controllers';
import { AdminTrainersService } from '@modules/admin/trainer/services';
import { AdminTrainersRepository } from '@modules/admin/trainer/repositories';
import { AdminNewsService } from '@modules/admin/news/services';
import { AdminProductsService } from '@modules/admin/product/services';
import { AdminProductsRepository } from '@modules/admin/product/repositories';
import { AdminProductsController } from '@modules/admin/product/controllers';
import { AdminProductCategoriesRepository } from '@modules/admin/product-category/repositories';
import { AdminProductCategoryController } from '@modules/admin/product-category/controllers';
import { AdminProductCategoriesService } from '@modules/admin/product-category/services';
import { FunderEntity } from '@src/entities/funder.entity';
import { AdminFundersService } from '@modules/admin/funder/services';
import { AdminFundersRepository } from '@modules/admin/funder/repositories';
import { AdminFundersController } from '@modules/admin/funder/controllers';
import { AdminManagementsController } from '@modules/admin/management/controllers';
import { AdminManagementsService } from '@modules/admin/management/services';
import { AdminManagementsRepository } from '@modules/admin/management/repositories';
import { AdminProjectsController } from '@modules/admin/project/controllers';
import { AdminProjectsService } from '@modules/admin/project/services';
import { AdminProjectsRepository } from '@modules/admin/project/repositories';
import { AdminMuseumsController } from '@modules/admin/museum/controllers';
import { AdminMuseumsService } from '@modules/admin/museum/services';
import { AdminMuseumsRepository } from '@modules/admin/museum/repositories';
import { AdminCafesController } from '@modules/admin/cafe/controllers';
import { AdminCafesService } from '@modules/admin/cafe/services';
import { AdminCafesRepository } from '@modules/admin/cafe/repositories';
import { AdminHotelsController } from '@modules/admin/hotel/controllers';
import { AdminHotelsService } from '@modules/admin/hotel/services';
import { AdminHotelsRepository } from '@modules/admin/hotel/repositories';
import { AdminKindergartensController } from '@modules/admin/kindergarten/controllers';
import { AdminKindergartensService } from '@modules/admin/kindergarten/services';
import { AdminKindergartensRepository } from '@modules/admin/kindergarten/repositories';
import { AdminMallsController } from '@modules/admin/mall/controllers';
import { AdminMallsService } from '@modules/admin/mall/services';
import { AdminMallsRepository } from '@modules/admin/mall/repositories';
import { AdminApplicationsController } from '@modules/admin/application/controllers';
import { AdminApplicationsService } from '@modules/admin/application/services';
import { AdminApplicationsRepository } from '@modules/admin/application/repositories';
import { AdminSocialNetworksController } from '@modules/admin/social-network/controllers';
import { AdminSocialNetworksService } from '@modules/admin/social-network/services';
import { AdminSocialNetworksRepository } from '@modules/admin/social-network/repositories';
import { AdminProductCollectionController } from '@modules/admin/product-collection/controllers';
import { AdminProductCollectionsService } from '@modules/admin/product-collection/services';
import { AdminProductCollectionsRepository } from '@modules/admin/product-collection/repositories';
import { AdminOrderController } from '@modules/admin/order/controllers';
import { AdminOrdersService } from '@modules/admin/order/services';
import { AdminOrdersRepository } from '@modules/admin/order/repositories';
import { AdminVacanciesController } from '@modules/admin/vacancy/controllers';
import { AdminVacanciesService } from '@modules/admin/vacancy/services';
import { AdminVacanciesRepository } from '@modules/admin/vacancy/repositories';
import { AdminUsersService } from '@modules/admin/user/services';
import { AdminUsersController } from '@modules/admin/user/controllers';
import { AdminUsersRepository } from '@modules/admin/user/repositories';
import { AdminJalgroupApplicationsController } from '@modules/admin/jalgroup-application/controllers';
import { AdminJalgroupApplicationsService } from '@modules/admin/jalgroup-application/services';
import { AdminJalgroupApplicationsRepository } from '@modules/admin/jalgroup-application/repositories';
import { AdminApartmentsController } from '@modules/admin/apartment/controllers';
import { AdminProjectBlockController } from '@modules/admin/project-block/controllers';
import { AdminApartmentsService } from '@modules/admin/apartment/services';
import { AdminApartmentsRepository } from '@modules/admin/apartment/repositories';
import { AdminProjectBlocksService } from '@modules/admin/project-block/services';
import { AdminProjectBlocksRepository } from '@modules/admin/project-block/repositories';
import { MailModule } from '@modules/core/mail/mail.module';
import { AdminVacancyRepliesController } from '@modules/admin/vacancy-reply/controllers/admin-vacancy-replies.controller';
import { AdminVacancyRepliesService } from '@modules/admin/vacancy-reply/services';
import { AdminVacancyRepliesRepository } from '@modules/admin/vacancy-reply/repositories';
import { AdminSchoolsController } from '@modules/admin/school/controllers';
import { AdminSchoolManagementsController } from '@modules/admin/school-management/controllers';
import { AdminSchoolsService } from '@modules/admin/school/services';
import { AdminSchoolsRepository } from '@modules/admin/school/repositories';
import { AdminSchoolManagementsService } from '@modules/admin/school-management/services';
import { AdminSchoolManagementsRepository } from '@modules/admin/school-management/repositories';
import {
  JwtAccessStrategy,
  JwtRefreshStrategy,
} from '@modules/auth/strategies';
import { AdminAuthRepository } from '@modules/admin/auth/repositories';
import { AdminAdminsController } from '@modules/admin/admin/controllers';
import { AdminAdminsService } from '@modules/admin/admin/services';
import { AdminAdminsRepository } from '@modules/admin/admin/repositories';
import { AdminExperienceMainpagesController } from '@modules/admin/experience-mainpage/controllers';
import { AdminExperienceMainpagesService } from '@modules/admin/experience-mainpage/services';
import { AdminExperienceMainpagesRepository } from '@modules/admin/experience-mainpage/repositories';
import { AdminCampsController } from '@modules/admin/camp/controllers';
import { AdminCampsService } from '@modules/admin/camp/services';
import { AdminCampsRepository } from '@modules/admin/camp/repositories';
import { AdminBannersController } from '@modules/admin/banner/controllers';
import { AdminBannersService } from '@modules/admin/banner/services';
import { AdminBannersRepository } from '@modules/admin/banner/repositories';
import { AdminTheProjectController } from './the-project/controllers/the-project.contorller';
import { AdminTheProjectRepository } from './the-project/repositories/the-project.repository';
import { AdminTheProjectService } from './the-project/services/the-project.service';
import { AdminVideosController } from '@modules/admin/video/controllers';
import { AdminVideosService } from '@modules/admin/video/services';
import { AdminVideosRepository } from '@modules/admin/video/repositories';
import { AdminContactController } from './contact/controllers/contact.contorller';
import { AdminContactRepository } from './contact/repositories/contact.repository';
import { AdminContactService } from './contact/services/contact.service';
import { AdminInfoPagesController } from '@modules/admin/info-page/controllers';
import { AdminInfoPagesService } from '@modules/admin/info-page/services';
import { AdminInfoPagesRepository } from '@modules/admin/info-page/repositories';
import { AdminQuestionAnswersController } from '@modules/admin/question-answer/controllers';
import { AdminQuestionAnswersService } from '@modules/admin/question-answer/services';
import { AdminQuestionAnswersRepository } from '@modules/admin/question-answer/repositories';
import { AdminClinicsController } from '@modules/admin/clinic/controllers';
import { AdminClinicsService } from '@modules/admin/clinic/services';
import { AdminClinicsRepository } from '@modules/admin/clinic/repositories';
import { AdminChampionshipsController } from '@modules/admin/championship/controllers';
import { AdminChampionshipsService } from '@modules/admin/championship/services';
import { AdminChampionshipsRepository } from '@modules/admin/championship/repositories';
import { AdminServiceItemsController } from '@modules/admin/service-item/controllers';
import { AdminServiceItemsService } from '@modules/admin/service-item/services';
import { AdminServiceItemsRepository } from '@modules/admin/service-item/repositories';
import { AdminFinreportsController } from '@modules/admin/finreport/controllers';
import { AdminFinreportsService } from '@modules/admin/finreport/services';
import { AdminFinreportsRepository } from '@modules/admin/finreport/repositories';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      FunderEntity,
      NewsEntity,
      TrainerEntity,
      ProductEntity,
      ProductCategoryEntity,
      ManagementEntity,
      ProjectEntity,
      MuseumEntity,
      CafeEntity,
      HotelEntity,
      KindergartenEntity,
      MallEntity,
      ApplicationEntity,
      SocialNetworkEntity,
      ProductCollectionEntity,
      OrderEntity,
      VacancyEntity,
      UserEntity,
      AdminEntity,
      JalgroupApplicationEntity,
      ProjectBlockEntity,
      ApartmentEntity,
      VacancyReplyEntity,
      SchoolEntity,
      SchoolManagementEntity,
      ServiceItemEntity,
      ExperienceMainpageEntity,
      CampEntity,
      BannerEntity,
      TheProjectEntity,
      VideoEntity,
      ContactEntity,
      InfoPageEntity,
      QuestionAnswerEntity,
      ClinicEntity,
      ChampionshipEntity,
      FinreportEntity,
      BannerLangRelationEntity,
      VideoLangRelationEntity,
    ]),
    JwtModule.register({}),
    MailModule,
    MinioModule,
  ],
  controllers: [
    AdminAuthController,
    AdminNewsController,
    AdminTrainersController,
    AdminProductsController,
    AdminProductCategoryController,
    AdminFundersController,
    AdminManagementsController,
    AdminProjectsController,
    AdminMuseumsController,
    AdminCafesController,
    AdminHotelsController,
    AdminKindergartensController,
    AdminMallsController,
    AdminApplicationsController,
    AdminSocialNetworksController,
    AdminProductCollectionController,
    AdminOrderController,
    AdminVacanciesController,
    AdminUsersController,
    AdminJalgroupApplicationsController,
    AdminApartmentsController,
    AdminProjectBlockController,
    AdminVacancyRepliesController,
    AdminSchoolsController,
    AdminSchoolManagementsController,
    AdminAdminsController,
    AdminExperienceMainpagesController,
    AdminCampsController,
    AdminBannersController,
    AdminTheProjectController,
    AdminVideosController,
    AdminContactController,
    AdminInfoPagesController,
    AdminQuestionAnswersController,
    AdminClinicsController,
    AdminChampionshipsController,
    AdminServiceItemsController,
    AdminFinreportsController,
  ],
  providers: [
    AdminAuthService,
    AdminAuthRepository,
    AdminNewsService,
    AdminNewsRepository,
    AdminTrainersService,
    AdminTrainersRepository,
    AdminProductsService,
    AdminProductsRepository,
    AdminProductCategoriesService,
    AdminProductCategoriesRepository,
    AdminFundersService,
    AdminFundersRepository,
    AdminManagementsService,
    AdminManagementsRepository,
    AdminProjectsService,
    AdminProjectsRepository,
    AdminMuseumsService,
    AdminMuseumsRepository,
    AdminCafesService,
    AdminCafesRepository,
    AdminHotelsService,
    AdminHotelsRepository,
    AdminKindergartensService,
    AdminKindergartensRepository,
    AdminMallsService,
    AdminMallsRepository,
    AdminApplicationsService,
    AdminApplicationsRepository,
    AdminSocialNetworksService,
    AdminSocialNetworksRepository,
    AdminProductCollectionsService,
    AdminProductCollectionsRepository,
    AdminOrdersService,
    AdminOrdersRepository,
    AdminVacanciesService,
    AdminVacanciesRepository,
    AdminUsersService,
    AdminUsersRepository,
    AdminJalgroupApplicationsService,
    AdminJalgroupApplicationsRepository,
    AdminApartmentsService,
    AdminApartmentsRepository,
    AdminProjectBlocksService,
    AdminProjectBlocksRepository,
    AdminVacancyRepliesService,
    AdminVacancyRepliesRepository,
    AdminSchoolsService,
    AdminSchoolsRepository,
    AdminSchoolManagementsService,
    AdminSchoolManagementsRepository,
    JwtAccessStrategy,
    JwtRefreshStrategy,
    AdminAdminsService,
    AdminAdminsRepository,
    AdminExperienceMainpagesService,
    AdminExperienceMainpagesRepository,
    AdminCampsService,
    AdminCampsRepository,
    AdminBannersService,
    AdminBannersRepository,
    AdminTheProjectService,
    AdminTheProjectRepository,
    AdminVideosService,
    AdminVideosRepository,
    AdminContactService,
    AdminContactRepository,
    AdminInfoPagesService,
    AdminInfoPagesRepository,
    AdminQuestionAnswersService,
    AdminQuestionAnswersRepository,
    AdminClinicsService,
    AdminClinicsRepository,
    AdminChampionshipsService,
    AdminChampionshipsRepository,
    AdminServiceItemsService,
    AdminServiceItemsRepository,
    AdminFinreportsService,
    AdminFinreportsRepository,
  ],
  exports: [
    AdminAuthService,
    AdminAuthRepository,
    AdminNewsService,
    AdminTrainersService,
    AdminProductsService,
    AdminProductCategoriesService,
    AdminFundersService,
    AdminManagementsService,
    AdminProjectsService,
    AdminMuseumsService,
    AdminCafesService,
    AdminHotelsService,
    AdminKindergartensService,
    AdminMallsService,
    AdminApplicationsService,
    AdminSocialNetworksService,
    AdminProductCollectionsService,
    AdminOrdersService,
    AdminVacanciesService,
    AdminUsersService,
    AdminJalgroupApplicationsService,
    AdminApartmentsService,
    AdminProjectBlocksService,
    AdminVacancyRepliesService,
    AdminSchoolsService,
    AdminSchoolManagementsService,
    AdminAdminsService,
    AdminAdminsRepository,
    AdminExperienceMainpagesService,
    AdminExperienceMainpagesRepository,
    AdminCampsService,
    AdminCampsRepository,
    AdminBannersService,
    AdminBannersRepository,
    AdminTheProjectService,
    AdminTheProjectRepository,
    AdminVideosService,
    AdminVideosRepository,
    AdminContactService,
    AdminContactRepository,
    AdminInfoPagesService,
    AdminInfoPagesRepository,
    AdminQuestionAnswersService,
    AdminQuestionAnswersRepository,
    AdminClinicsService,
    AdminClinicsRepository,
    AdminChampionshipsService,
    AdminChampionshipsRepository,
    AdminServiceItemsService,
    AdminServiceItemsRepository,
    AdminFinreportsService,
    AdminFinreportsRepository,
  ],
})
export class AdminModule {}
