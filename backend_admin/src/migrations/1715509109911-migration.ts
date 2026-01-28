import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1715509109911 implements MigrationInterface {
  name = 'Migration1715509109911';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "public"."banner_banner_type_enum" AS ENUM('news', 'service', 'service_item', 'experience-mainpage', 'jalgroup-mainpage')`,
    );
    await queryRunner.query(
      `ALTER TABLE "banner" ADD "banner_type" "public"."banner_banner_type_enum" NOT NULL DEFAULT 'news'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "banner" DROP COLUMN "banner_type"`);
    await queryRunner.query(`DROP TYPE "public"."banner_banner_type_enum"`);
  }
}
