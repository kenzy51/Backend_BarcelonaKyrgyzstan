import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1714051051738 implements MigrationInterface {
  name = 'Migration1714051051738';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TYPE "public"."news_news_type_enum" RENAME TO "news_news_type_enum_old"`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."news_news_type_enum" AS ENUM('common', 'jalal-abad', 'bishkek', 'jalgroup')`,
    );
    await queryRunner.query(
      `ALTER TABLE "news" ALTER COLUMN "news_type" TYPE "public"."news_news_type_enum" USING "news_type"::"text"::"public"."news_news_type_enum"`,
    );
    await queryRunner.query(`DROP TYPE "public"."news_news_type_enum_old"`);
    await queryRunner.query(
      `ALTER TABLE "kindergarten" ALTER COLUMN "video" SET NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "kindergarten" ALTER COLUMN "video" DROP NOT NULL`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."news_news_type_enum_old" AS ENUM('common', 'jalal-abad', 'bishkek')`,
    );
    await queryRunner.query(
      `ALTER TABLE "news" ALTER COLUMN "news_type" TYPE "public"."news_news_type_enum_old" USING "news_type"::"text"::"public"."news_news_type_enum_old"`,
    );
    await queryRunner.query(`DROP TYPE "public"."news_news_type_enum"`);
    await queryRunner.query(
      `ALTER TYPE "public"."news_news_type_enum_old" RENAME TO "news_news_type_enum"`,
    );
  }
}
