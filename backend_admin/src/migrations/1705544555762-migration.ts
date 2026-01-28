import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1705544555762 implements MigrationInterface {
  name = 'Migration1705544555762';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "public"."kindergarten_kindergarten_type_enum" AS ENUM('jalal-abad', 'bishkek')`,
    );
    await queryRunner.query(
      `CREATE TABLE "kindergarten" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "title" jsonb NOT NULL, "description" jsonb NOT NULL, "text" jsonb NOT NULL, "kindergarten_type" "public"."kindergarten_kindergarten_type_enum" NOT NULL, "images" text array NOT NULL, "banner" character varying NOT NULL, "video" character varying NOT NULL, "preview_path" character varying, CONSTRAINT "PK_f164358e4100850116659a0cf0a" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."management_management_type_enum" AS ENUM('director', 'ceo')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."management_status_enum" AS ENUM('active', 'archived', 'deleted')`,
    );
    await queryRunner.query(
      `CREATE TABLE "management" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "firstname" character varying NOT NULL, "lastname" character varying NOT NULL, "description" jsonb NOT NULL, "management_type" "public"."management_management_type_enum" NOT NULL, "status" "public"."management_status_enum" NOT NULL, "photo" character varying NOT NULL, CONSTRAINT "PK_102239e9755a386d64cad974ac3" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."camp-application_application_type_enum" AS ENUM('jalal-abad', 'bishkek')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."camp-application_status_enum" AS ENUM('active', 'completed', 'deleted')`,
    );
    await queryRunner.query(
      `CREATE TABLE "camp-application" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "email" character varying NOT NULL, "phone" character varying NOT NULL, "username" character varying NOT NULL, "application_type" "public"."camp-application_application_type_enum" NOT NULL, "status" "public"."camp-application_status_enum" NOT NULL, CONSTRAINT "UQ_950721b18a34e727a25c9b3fa97" UNIQUE ("email"), CONSTRAINT "PK_0cca58f87a8d309a4a660cf5d7f" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."hotel_hotel_type_enum" AS ENUM('jalal-abad', 'bishkek')`,
    );
    await queryRunner.query(
      `CREATE TABLE "hotel" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "title" jsonb NOT NULL, "description" jsonb NOT NULL, "text" jsonb NOT NULL, "hotel_type" "public"."hotel_hotel_type_enum" NOT NULL, "images" text array NOT NULL, "banner" character varying NOT NULL, "video" character varying NOT NULL, "preview_path" character varying, CONSTRAINT "PK_3a62ac86b369b36c1a297e9ab26" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."user_status_enum" AS ENUM('active', 'banned')`,
    );
    await queryRunner.query(
      `CREATE TABLE "user" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "email" character varying NOT NULL, "passwordHash" character varying, "lastPasswordResetDate" TIMESTAMP NOT NULL, "name" character varying, "lastname" character varying, "avatar" character varying, "status" "public"."user_status_enum" NOT NULL DEFAULT 'active', "destructAt" TIMESTAMP, "verificationId" integer, CONSTRAINT "UQ_e12875dfb3b1d92d7d7c5377e22" UNIQUE ("email"), CONSTRAINT "REL_6c4dd8e21a4e8131d8a66e430c" UNIQUE ("verificationId"), CONSTRAINT "PK_cace4a159ff9f2512dd42373760" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "comments" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "text" character varying(750) NOT NULL, "isEdited" boolean NOT NULL DEFAULT false, "newsId" uuid NOT NULL, "authorId" integer NOT NULL, "parentId" integer, "replyId" integer, CONSTRAINT "PK_8bf68bc960f2b69e818bdb90dcb" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."news_color_enum" AS ENUM('light', 'dark')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."news_news_type_enum" AS ENUM('common', 'jalal-abad', 'bishkek')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."news_status_enum" AS ENUM('active', 'archived', 'deleted')`,
    );
    await queryRunner.query(
      `CREATE TABLE "news" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "title" jsonb NOT NULL, "description" jsonb NOT NULL, "text" jsonb NOT NULL, "color" "public"."news_color_enum" NOT NULL, "news_type" "public"."news_news_type_enum" NOT NULL, "status" "public"."news_status_enum" NOT NULL, "images" text array, "banner" character varying NOT NULL, "video" character varying, "preview_path" character varying, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_39a43dfcb6007180f04aff2357e" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."funder_funder_type_enum" AS ENUM('barca-experience', 'jal-group')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."funder_status_enum" AS ENUM('active', 'archived', 'deleted')`,
    );
    await queryRunner.query(
      `CREATE TABLE "funder" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "name" character varying NOT NULL, "description" jsonb NOT NULL, "funder_type" "public"."funder_funder_type_enum" NOT NULL, "status" "public"."funder_status_enum" NOT NULL, "photo" character varying NOT NULL, "url" character varying NOT NULL, CONSTRAINT "UQ_673fbbc01d3cb086a28e476ba9f" UNIQUE ("name"), CONSTRAINT "PK_e34ffe86cfb5df3896aa68e767a" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."trainer_trainer_type_enum" AS ENUM('jalal-abad', 'bishkek')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."trainer_status_enum" AS ENUM('active', 'archived', 'deleted')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."trainer_country_enum" AS ENUM('spain', 'kyrgyzstan')`,
    );
    await queryRunner.query(
      `CREATE TABLE "trainer" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "firstname" character varying NOT NULL, "lastname" character varying NOT NULL, "description" jsonb NOT NULL, "trainer_type" "public"."trainer_trainer_type_enum" NOT NULL, "status" "public"."trainer_status_enum" NOT NULL, "photo" character varying NOT NULL, "experience" integer NOT NULL, "country" "public"."trainer_country_enum" NOT NULL, CONSTRAINT "PK_8dfa741df6d52a0da8ad93f0c7e" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."product_status_enum" AS ENUM('active', 'archived', 'deleted')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."product_product_status_enum" AS ENUM('available', 'unavailable')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."product_color_enum" AS ENUM('white', 'black', 'purple', 'yellow', 'red', 'grey')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."product_product_sex_enum" AS ENUM('men', 'women', 'boy', 'girl', 'none')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."product_product_type_enum" AS ENUM('clothes', 'shoes', 'none')`,
    );
    await queryRunner.query(
      `CREATE TABLE "product" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "name" jsonb NOT NULL, "description" jsonb NOT NULL, "status" "public"."product_status_enum" NOT NULL, "product_status" "public"."product_product_status_enum" NOT NULL, "images" text array, "sold_amount" integer NOT NULL, "color" "public"."product_color_enum" NOT NULL, "current_price" integer NOT NULL, "old_price" integer NOT NULL, "quantity" integer DEFAULT '0', "product_sex" "public"."product_product_sex_enum" NOT NULL, "product_type" "public"."product_product_type_enum" NOT NULL, "sizes" jsonb, "categoryId" integer NOT NULL, "collectionId" integer NOT NULL, CONSTRAINT "PK_bebc9158e480b949565b4dc7a82" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_ff0c0301a95e517153df97f681" ON "product" ("categoryId") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_a39d98111ddda0b737e683ff84" ON "product" ("collectionId") `,
    );
    await queryRunner.query(
      `CREATE TABLE "product-category" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "name" jsonb NOT NULL, "description" jsonb NOT NULL, "image" character varying NOT NULL, "favorite" boolean NOT NULL DEFAULT false, CONSTRAINT "PK_ac96ed58add04e431244798a69c" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."museum_museum_type_enum" AS ENUM('jalal-abad', 'bishkek')`,
    );
    await queryRunner.query(
      `CREATE TABLE "museum" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "title" jsonb NOT NULL, "description" jsonb NOT NULL, "text" jsonb NOT NULL, "museum_type" "public"."museum_museum_type_enum" NOT NULL, "images" text array NOT NULL, "banner" character varying NOT NULL, "video" character varying NOT NULL, "preview_path" character varying, CONSTRAINT "PK_0703d41faa099e68978bd253ca5" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."cafe_cafe_type_enum" AS ENUM('jalal-abad', 'bishkek')`,
    );
    await queryRunner.query(
      `CREATE TABLE "cafe" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "title" jsonb NOT NULL, "description" jsonb NOT NULL, "text" jsonb NOT NULL, "cafe_type" "public"."cafe_cafe_type_enum" NOT NULL, "images" text array NOT NULL, "banner" character varying NOT NULL, "video" character varying NOT NULL, "preview_path" character varying, CONSTRAINT "PK_6a8e07e999390426ba5c5572d89" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."mall_mall_type_enum" AS ENUM('jalal-abad', 'bishkek')`,
    );
    await queryRunner.query(
      `CREATE TABLE "mall" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "title" jsonb NOT NULL, "description" jsonb NOT NULL, "text" jsonb NOT NULL, "mall_type" "public"."mall_mall_type_enum" NOT NULL, "images" text array NOT NULL, "banner" character varying NOT NULL, "video" character varying NOT NULL, "preview_path" character varying, CONSTRAINT "PK_dcbb9f7382344fa4858f675da42" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."social-network_social_network_type_enum" AS ENUM('facebook', 'instagram', 'twitter')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."social-network_type_enum" AS ENUM('jal-group', 'jalal-abad', 'bishkek', 'news')`,
    );
    await queryRunner.query(
      `CREATE TABLE "social-network" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "title" character varying NOT NULL, "url" character varying NOT NULL, "social_network_type" "public"."social-network_social_network_type_enum" NOT NULL, "type" "public"."social-network_type_enum" NOT NULL, CONSTRAINT "UQ_61257024ca82fc92dbc565322a9" UNIQUE ("title"), CONSTRAINT "PK_94048a80d669b9dbfaa16576997" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "product-collection" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "name" jsonb NOT NULL, "description" jsonb NOT NULL, "image" character varying NOT NULL, CONSTRAINT "PK_4e61208323e6b5a5331c0c08348" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "userVerification" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "passwordVerificationCode" character varying, "lastPasswordVerificationCodeSentAt" TIMESTAMP WITH TIME ZONE, "emailVerificationCode" character varying, "lastEmailVerificationCodeSentAt" TIMESTAMP WITH TIME ZONE, "verifiedEmail" boolean NOT NULL DEFAULT false, "registered" boolean NOT NULL DEFAULT false, "userId" integer, CONSTRAINT "REL_fa6590c22bdd53c5f0e03d1457" UNIQUE ("userId"), CONSTRAINT "PK_71522ed088193b35ec1c8870bc4" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "order-item" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "quantity" integer NOT NULL, "true_price" integer NOT NULL, "size" character varying, "productId" integer NOT NULL, "orderId" integer, CONSTRAINT "PK_e06b16183c1f2f8b09f359ed572" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_29ee234059c3b7a783bddac5bf" ON "order-item" ("orderId") `,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."order_status_enum" AS ENUM('active', 'canceled', 'finished')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."order_sub_status_enum" AS ENUM('unpaid', 'paid', 'rejected', 'returned', 'checking', 'delivered')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."order_payment_method_enum" AS ENUM('cash', 'card')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."order_shipping_method_enum" AS ENUM('pickup', 'delivery')`,
    );
    await queryRunner.query(
      `CREATE TABLE "order" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "order_number" character varying NOT NULL, "status" "public"."order_status_enum" NOT NULL, "sub_status" "public"."order_sub_status_enum" NOT NULL, "payment_method" "public"."order_payment_method_enum" NOT NULL, "shipping_method" "public"."order_shipping_method_enum" NOT NULL, "cost" integer NOT NULL, "recepient" jsonb NOT NULL, "end_date" TIMESTAMP WITH TIME ZONE, "order_type" character varying NOT NULL, "reservation_time" TIMESTAMP WITH TIME ZONE, "customerId" integer NOT NULL, CONSTRAINT "UQ_f9180f384353c621e8d0c414c14" UNIQUE ("order_number"), CONSTRAINT "PK_1031171c13130102495201e3e20" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_124456e637cca7a415897dce65" ON "order" ("customerId") `,
    );
    await queryRunner.query(
      `CREATE TABLE "shipping-address" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "city" character varying NOT NULL, "street" character varying NOT NULL, "house" character varying NOT NULL, "apartment" character varying, "userId" integer, CONSTRAINT "REL_4e2d43149fab53d0b12487cf22" UNIQUE ("userId"), CONSTRAINT "PK_063ad15dea0a2603cd12e9dbd4d" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_4e2d43149fab53d0b12487cf22" ON "shipping-address" ("userId") `,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."vacancy-reply_status_enum" AS ENUM('review', 'rejected', 'accepted')`,
    );
    await queryRunner.query(
      `CREATE TABLE "vacancy-reply" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "email" character varying NOT NULL, "cv" character varying NOT NULL, "coverLetter" character varying, "status" "public"."vacancy-reply_status_enum" NOT NULL, "vacancyId" integer NOT NULL, CONSTRAINT "PK_0cab333d8071576a7f3caecfd50" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_09c75ad6c333333bf1e3315636" ON "vacancy-reply" ("vacancyId") `,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."vacancy_status_enum" AS ENUM('active', 'archived', 'deleted')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."vacancy_vacancy_type_enum" AS ENUM('barca-experience', 'jalgroup')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."vacancy_vacancy_city_enum" AS ENUM('jalal-abad', 'bishkek')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."vacancy_experience_enum" AS ENUM('none', 'less-one', 'one_three', 'three_six')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."vacancy_employment_enum" AS ENUM('part-time', 'full-time')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."vacancy_work_type_enum" AS ENUM('office', 'remote')`,
    );
    await queryRunner.query(
      `CREATE TABLE "vacancy" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "title" jsonb NOT NULL, "description" jsonb NOT NULL, "work_conditions" jsonb NOT NULL, "skills" jsonb NOT NULL, "status" "public"."vacancy_status_enum" NOT NULL, "vacancy_type" "public"."vacancy_vacancy_type_enum" NOT NULL, "vacancy_city" "public"."vacancy_vacancy_city_enum" NOT NULL, "experience" "public"."vacancy_experience_enum" NOT NULL, "employment" "public"."vacancy_employment_enum" NOT NULL, "work_type" "public"."vacancy_work_type_enum" NOT NULL, "min_salary" integer NOT NULL, "max_salary" integer NOT NULL, CONSTRAINT "PK_8fa1981f63bc24e1712707d492b" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."jalgroup-application_status_enum" AS ENUM('active', 'completed', 'deleted')`,
    );
    await queryRunner.query(
      `CREATE TABLE "jalgroup-application" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "email" character varying, "phone" character varying NOT NULL, "lastname" character varying, "name" character varying NOT NULL, "text" character varying NOT NULL, "status" "public"."jalgroup-application_status_enum" NOT NULL, CONSTRAINT "PK_802247b375abb026b42d018505b" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."school-management_school_management_type_enum" AS ENUM('director', 'head', 'teacher', 'staff')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."school-management_status_enum" AS ENUM('active', 'archived', 'deleted')`,
    );
    await queryRunner.query(
      `CREATE TABLE "school-management" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "firstname" character varying NOT NULL, "lastname" character varying NOT NULL, "description" jsonb NOT NULL, "school_management_type" "public"."school-management_school_management_type_enum" NOT NULL, "status" "public"."school-management_status_enum" NOT NULL, "photo" character varying NOT NULL, "schoolId" integer NOT NULL, CONSTRAINT "PK_e9b28a63977b512ea60bc5374f7" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_dfbb588c1b0800f807be9297a4" ON "school-management" ("schoolId") `,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."school_school_type_enum" AS ENUM('jalal-abad', 'bishkek')`,
    );
    await queryRunner.query(
      `CREATE TABLE "school" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "title" jsonb NOT NULL, "description" jsonb NOT NULL, "text" jsonb NOT NULL, "school_type" "public"."school_school_type_enum" NOT NULL, "images" text array NOT NULL, "banner" character varying NOT NULL, "video" character varying NOT NULL, "preview_path" character varying, CONSTRAINT "PK_57836c3fe2f2c7734b20911755e" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."project_status_enum" AS ENUM('active', 'archived', 'deleted')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."project_type_enum" AS ENUM('monolithic', 'brick', 'panel')`,
    );
    await queryRunner.query(
      `CREATE TABLE "project" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "title" jsonb NOT NULL, "description" jsonb NOT NULL, "text" jsonb NOT NULL, "status" "public"."project_status_enum" NOT NULL, "type" "public"."project_type_enum" NOT NULL, "floor_amount" integer NOT NULL, "images" text array NOT NULL, "apartment_images" text array NOT NULL, "banner" character varying NOT NULL, "video" character varying NOT NULL, "preview_path" character varying, CONSTRAINT "PK_4d68b1358bb5b766d3e78f32f57" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."project-block_block_name_enum" AS ENUM('A', 'B', 'C', 'D', 'E', 'F')`,
    );
    await queryRunner.query(
      `CREATE TABLE "project-block" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "block_name" "public"."project-block_block_name_enum" NOT NULL, "images" text array NOT NULL, "projectId" integer NOT NULL, CONSTRAINT "PK_b8c9ee2b23c36134cdf5f27ba3c" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_666341ec8f7777528608e922a8" ON "project-block" ("projectId") `,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."apartment_status_enum" AS ENUM('active', 'sold', 'deleted')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."apartment_type_enum" AS ENUM('apartment', 'studio')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."apartment_quarter_completion_enum" AS ENUM('I', 'II', 'III', 'IV')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."apartment_decoration_enum" AS ENUM('rough', 'white-box', 'finishing', 'turnkey')`,
    );
    await queryRunner.query(
      `CREATE TABLE "apartment" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "title" jsonb NOT NULL, "area" numeric(10,2) NOT NULL, "ceiling_heights" numeric(10,2) NOT NULL, "total" integer NOT NULL, "apartment_amount" integer NOT NULL, "floor" integer NOT NULL, "year_completion" integer NOT NULL, "images" text array NOT NULL, "plan" character varying NOT NULL, "status" "public"."apartment_status_enum" NOT NULL, "type" "public"."apartment_type_enum" NOT NULL, "quarter_completion" "public"."apartment_quarter_completion_enum" NOT NULL, "decoration" "public"."apartment_decoration_enum" NOT NULL, "projectBlockId" integer NOT NULL, CONSTRAINT "PK_c3d874d9924f6f16223162b3d3a" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_ae67a57aa87ee5adf3045571e1" ON "apartment" ("projectBlockId") `,
    );
    await queryRunner.query(
      `CREATE TABLE "comment-reply-read" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "read" boolean NOT NULL DEFAULT false, "commentId" integer, CONSTRAINT "REL_e7e5901a13cf3fb78249a3c721" UNIQUE ("commentId"), CONSTRAINT "PK_022f0eff722aac21bf4ac479582" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_6c4dd8e21a4e8131d8a66e430c0" FOREIGN KEY ("verificationId") REFERENCES "userVerification"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "comments" ADD CONSTRAINT "FK_86fb3a1330e43f9767b3b6df238" FOREIGN KEY ("newsId") REFERENCES "news"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "comments" ADD CONSTRAINT "FK_4548cc4a409b8651ec75f70e280" FOREIGN KEY ("authorId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "comments" ADD CONSTRAINT "FK_8770bd9030a3d13c5f79a7d2e81" FOREIGN KEY ("parentId") REFERENCES "comments"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "comments" ADD CONSTRAINT "FK_9029c2464ed0c122197be4f60b8" FOREIGN KEY ("replyId") REFERENCES "user"("id") ON DELETE SET NULL ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "product" ADD CONSTRAINT "FK_ff0c0301a95e517153df97f6812" FOREIGN KEY ("categoryId") REFERENCES "product-category"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "product" ADD CONSTRAINT "FK_a39d98111ddda0b737e683ff847" FOREIGN KEY ("collectionId") REFERENCES "product-collection"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "userVerification" ADD CONSTRAINT "FK_fa6590c22bdd53c5f0e03d1457a" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "order-item" ADD CONSTRAINT "FK_6811363ab71c6dca8ebc9db33f6" FOREIGN KEY ("productId") REFERENCES "product"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "order-item" ADD CONSTRAINT "FK_29ee234059c3b7a783bddac5bf8" FOREIGN KEY ("orderId") REFERENCES "order"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "order" ADD CONSTRAINT "FK_124456e637cca7a415897dce659" FOREIGN KEY ("customerId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "shipping-address" ADD CONSTRAINT "FK_4e2d43149fab53d0b12487cf222" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "vacancy-reply" ADD CONSTRAINT "FK_09c75ad6c333333bf1e33156364" FOREIGN KEY ("vacancyId") REFERENCES "vacancy"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "school-management" ADD CONSTRAINT "FK_dfbb588c1b0800f807be9297a4c" FOREIGN KEY ("schoolId") REFERENCES "school"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "project-block" ADD CONSTRAINT "FK_666341ec8f7777528608e922a8f" FOREIGN KEY ("projectId") REFERENCES "project"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "apartment" ADD CONSTRAINT "FK_ae67a57aa87ee5adf3045571e18" FOREIGN KEY ("projectBlockId") REFERENCES "project-block"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "comment-reply-read" ADD CONSTRAINT "FK_e7e5901a13cf3fb78249a3c7214" FOREIGN KEY ("commentId") REFERENCES "comments"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "comment-reply-read" DROP CONSTRAINT "FK_e7e5901a13cf3fb78249a3c7214"`,
    );
    await queryRunner.query(
      `ALTER TABLE "apartment" DROP CONSTRAINT "FK_ae67a57aa87ee5adf3045571e18"`,
    );
    await queryRunner.query(
      `ALTER TABLE "project-block" DROP CONSTRAINT "FK_666341ec8f7777528608e922a8f"`,
    );
    await queryRunner.query(
      `ALTER TABLE "school-management" DROP CONSTRAINT "FK_dfbb588c1b0800f807be9297a4c"`,
    );
    await queryRunner.query(
      `ALTER TABLE "vacancy-reply" DROP CONSTRAINT "FK_09c75ad6c333333bf1e33156364"`,
    );
    await queryRunner.query(
      `ALTER TABLE "shipping-address" DROP CONSTRAINT "FK_4e2d43149fab53d0b12487cf222"`,
    );
    await queryRunner.query(
      `ALTER TABLE "order" DROP CONSTRAINT "FK_124456e637cca7a415897dce659"`,
    );
    await queryRunner.query(
      `ALTER TABLE "order-item" DROP CONSTRAINT "FK_29ee234059c3b7a783bddac5bf8"`,
    );
    await queryRunner.query(
      `ALTER TABLE "order-item" DROP CONSTRAINT "FK_6811363ab71c6dca8ebc9db33f6"`,
    );
    await queryRunner.query(
      `ALTER TABLE "userVerification" DROP CONSTRAINT "FK_fa6590c22bdd53c5f0e03d1457a"`,
    );
    await queryRunner.query(
      `ALTER TABLE "product" DROP CONSTRAINT "FK_a39d98111ddda0b737e683ff847"`,
    );
    await queryRunner.query(
      `ALTER TABLE "product" DROP CONSTRAINT "FK_ff0c0301a95e517153df97f6812"`,
    );
    await queryRunner.query(
      `ALTER TABLE "comments" DROP CONSTRAINT "FK_9029c2464ed0c122197be4f60b8"`,
    );
    await queryRunner.query(
      `ALTER TABLE "comments" DROP CONSTRAINT "FK_8770bd9030a3d13c5f79a7d2e81"`,
    );
    await queryRunner.query(
      `ALTER TABLE "comments" DROP CONSTRAINT "FK_4548cc4a409b8651ec75f70e280"`,
    );
    await queryRunner.query(
      `ALTER TABLE "comments" DROP CONSTRAINT "FK_86fb3a1330e43f9767b3b6df238"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "FK_6c4dd8e21a4e8131d8a66e430c0"`,
    );
    await queryRunner.query(`DROP TABLE "comment-reply-read"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_ae67a57aa87ee5adf3045571e1"`,
    );
    await queryRunner.query(`DROP TABLE "apartment"`);
    await queryRunner.query(`DROP TYPE "public"."apartment_decoration_enum"`);
    await queryRunner.query(
      `DROP TYPE "public"."apartment_quarter_completion_enum"`,
    );
    await queryRunner.query(`DROP TYPE "public"."apartment_type_enum"`);
    await queryRunner.query(`DROP TYPE "public"."apartment_status_enum"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_666341ec8f7777528608e922a8"`,
    );
    await queryRunner.query(`DROP TABLE "project-block"`);
    await queryRunner.query(
      `DROP TYPE "public"."project-block_block_name_enum"`,
    );
    await queryRunner.query(`DROP TABLE "project"`);
    await queryRunner.query(`DROP TYPE "public"."project_type_enum"`);
    await queryRunner.query(`DROP TYPE "public"."project_status_enum"`);
    await queryRunner.query(`DROP TABLE "school"`);
    await queryRunner.query(`DROP TYPE "public"."school_school_type_enum"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_dfbb588c1b0800f807be9297a4"`,
    );
    await queryRunner.query(`DROP TABLE "school-management"`);
    await queryRunner.query(
      `DROP TYPE "public"."school-management_status_enum"`,
    );
    await queryRunner.query(
      `DROP TYPE "public"."school-management_school_management_type_enum"`,
    );
    await queryRunner.query(`DROP TABLE "jalgroup-application"`);
    await queryRunner.query(
      `DROP TYPE "public"."jalgroup-application_status_enum"`,
    );
    await queryRunner.query(`DROP TABLE "vacancy"`);
    await queryRunner.query(`DROP TYPE "public"."vacancy_work_type_enum"`);
    await queryRunner.query(`DROP TYPE "public"."vacancy_employment_enum"`);
    await queryRunner.query(`DROP TYPE "public"."vacancy_experience_enum"`);
    await queryRunner.query(`DROP TYPE "public"."vacancy_vacancy_city_enum"`);
    await queryRunner.query(`DROP TYPE "public"."vacancy_vacancy_type_enum"`);
    await queryRunner.query(`DROP TYPE "public"."vacancy_status_enum"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_09c75ad6c333333bf1e3315636"`,
    );
    await queryRunner.query(`DROP TABLE "vacancy-reply"`);
    await queryRunner.query(`DROP TYPE "public"."vacancy-reply_status_enum"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_4e2d43149fab53d0b12487cf22"`,
    );
    await queryRunner.query(`DROP TABLE "shipping-address"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_124456e637cca7a415897dce65"`,
    );
    await queryRunner.query(`DROP TABLE "order"`);
    await queryRunner.query(`DROP TYPE "public"."order_shipping_method_enum"`);
    await queryRunner.query(`DROP TYPE "public"."order_payment_method_enum"`);
    await queryRunner.query(`DROP TYPE "public"."order_sub_status_enum"`);
    await queryRunner.query(`DROP TYPE "public"."order_status_enum"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_29ee234059c3b7a783bddac5bf"`,
    );
    await queryRunner.query(`DROP TABLE "order-item"`);
    await queryRunner.query(`DROP TABLE "userVerification"`);
    await queryRunner.query(`DROP TABLE "product-collection"`);
    await queryRunner.query(`DROP TABLE "social-network"`);
    await queryRunner.query(`DROP TYPE "public"."social-network_type_enum"`);
    await queryRunner.query(
      `DROP TYPE "public"."social-network_social_network_type_enum"`,
    );
    await queryRunner.query(`DROP TABLE "mall"`);
    await queryRunner.query(`DROP TYPE "public"."mall_mall_type_enum"`);
    await queryRunner.query(`DROP TABLE "cafe"`);
    await queryRunner.query(`DROP TYPE "public"."cafe_cafe_type_enum"`);
    await queryRunner.query(`DROP TABLE "museum"`);
    await queryRunner.query(`DROP TYPE "public"."museum_museum_type_enum"`);
    await queryRunner.query(`DROP TABLE "product-category"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_a39d98111ddda0b737e683ff84"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_ff0c0301a95e517153df97f681"`,
    );
    await queryRunner.query(`DROP TABLE "product"`);
    await queryRunner.query(`DROP TYPE "public"."product_product_type_enum"`);
    await queryRunner.query(`DROP TYPE "public"."product_product_sex_enum"`);
    await queryRunner.query(`DROP TYPE "public"."product_color_enum"`);
    await queryRunner.query(`DROP TYPE "public"."product_product_status_enum"`);
    await queryRunner.query(`DROP TYPE "public"."product_status_enum"`);
    await queryRunner.query(`DROP TABLE "trainer"`);
    await queryRunner.query(`DROP TYPE "public"."trainer_country_enum"`);
    await queryRunner.query(`DROP TYPE "public"."trainer_status_enum"`);
    await queryRunner.query(`DROP TYPE "public"."trainer_trainer_type_enum"`);
    await queryRunner.query(`DROP TABLE "funder"`);
    await queryRunner.query(`DROP TYPE "public"."funder_status_enum"`);
    await queryRunner.query(`DROP TYPE "public"."funder_funder_type_enum"`);
    await queryRunner.query(`DROP TABLE "news"`);
    await queryRunner.query(`DROP TYPE "public"."news_status_enum"`);
    await queryRunner.query(`DROP TYPE "public"."news_news_type_enum"`);
    await queryRunner.query(`DROP TYPE "public"."news_color_enum"`);
    await queryRunner.query(`DROP TABLE "comments"`);
    await queryRunner.query(`DROP TABLE "user"`);
    await queryRunner.query(`DROP TYPE "public"."user_status_enum"`);
    await queryRunner.query(`DROP TABLE "hotel"`);
    await queryRunner.query(`DROP TYPE "public"."hotel_hotel_type_enum"`);
    await queryRunner.query(`DROP TABLE "camp-application"`);
    await queryRunner.query(
      `DROP TYPE "public"."camp-application_status_enum"`,
    );
    await queryRunner.query(
      `DROP TYPE "public"."camp-application_application_type_enum"`,
    );
    await queryRunner.query(`DROP TABLE "management"`);
    await queryRunner.query(`DROP TYPE "public"."management_status_enum"`);
    await queryRunner.query(
      `DROP TYPE "public"."management_management_type_enum"`,
    );
    await queryRunner.query(`DROP TABLE "kindergarten"`);
    await queryRunner.query(
      `DROP TYPE "public"."kindergarten_kindergarten_type_enum"`,
    );
  }
}
