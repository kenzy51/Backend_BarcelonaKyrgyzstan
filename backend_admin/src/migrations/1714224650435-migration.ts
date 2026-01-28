import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1714224650435 implements MigrationInterface {
  name = 'Migration1714224650435';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "public"."info-page_info_page_type_enum" AS ENUM('privacy-policy', 'faq', 'cookies')`,
    );
    await queryRunner.query(
      `CREATE TABLE "info-page" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "title" jsonb NOT NULL, "description" jsonb NOT NULL, "text" jsonb NOT NULL, "info_page_type" "public"."info-page_info_page_type_enum" NOT NULL, "images" text array, CONSTRAINT "PK_09306b102805433b4bd78888c93" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "info-page"`);
    await queryRunner.query(
      `DROP TYPE "public"."info-page_info_page_type_enum"`,
    );
  }
}
