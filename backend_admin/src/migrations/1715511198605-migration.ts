import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1715511198605 implements MigrationInterface {
  name = 'Migration1715511198605';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "banner" ALTER COLUMN "banner_type" DROP DEFAULT`,
    );
    await queryRunner.query(
      `ALTER TABLE "funder" DROP CONSTRAINT "UQ_673fbbc01d3cb086a28e476ba9f"`,
    );
    await queryRunner.query(`ALTER TABLE "funder" DROP COLUMN "name"`);
    await queryRunner.query(
      `ALTER TABLE "funder" ADD "name" jsonb NOT NULL DEFAULT '{}'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "funder" DROP COLUMN "name"`);
    await queryRunner.query(
      `ALTER TABLE "funder" ADD "name" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "funder" ADD CONSTRAINT "UQ_673fbbc01d3cb086a28e476ba9f" UNIQUE ("name")`,
    );
    await queryRunner.query(
      `ALTER TABLE "banner" ALTER COLUMN "banner_type" SET DEFAULT 'news'`,
    );
  }
}
