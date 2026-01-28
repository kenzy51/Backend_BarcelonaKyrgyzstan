import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1707736028917 implements MigrationInterface {
  name = 'Migration1707736028917';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "product-category" ADD "isMain" boolean NOT NULL DEFAULT false`,
    );
    await queryRunner.query(
      `ALTER TABLE "product-category" ADD "isRecommendation" boolean NOT NULL DEFAULT false`,
    );
    await queryRunner.query(
      `ALTER TABLE "product-collection" ADD "isMain" boolean NOT NULL DEFAULT false`,
    );
    await queryRunner.query(
      `ALTER TABLE "product-collection" ADD "isRecommendation" boolean NOT NULL DEFAULT false`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "product-collection" DROP COLUMN "isRecommendation"`,
    );
    await queryRunner.query(
      `ALTER TABLE "product-collection" DROP COLUMN "isMain"`,
    );
    await queryRunner.query(
      `ALTER TABLE "product-category" DROP COLUMN "isRecommendation"`,
    );
    await queryRunner.query(
      `ALTER TABLE "product-category" DROP COLUMN "isMain"`,
    );
  }
}
