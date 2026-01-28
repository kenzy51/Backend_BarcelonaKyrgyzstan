import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1713902828850 implements MigrationInterface {
  name = 'Migration1713902828850';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "experience-mainpage" DROP COLUMN "title"`,
    );
    await queryRunner.query(
      `ALTER TABLE "experience-mainpage" DROP COLUMN "description"`,
    );
    await queryRunner.query(
      `ALTER TABLE "experience-mainpage" DROP COLUMN "banner"`,
    );
    await queryRunner.query(
      `ALTER TABLE "experience-mainpage" DROP COLUMN "link"`,
    );
    await queryRunner.query(
      `ALTER TABLE "experience-mainpage" ADD "banners" jsonb NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "experience-mainpage" DROP COLUMN "banners"`,
    );
    await queryRunner.query(
      `ALTER TABLE "experience-mainpage" ADD "link" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "experience-mainpage" ADD "banner" jsonb NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "experience-mainpage" ADD "description" jsonb`,
    );
    await queryRunner.query(
      `ALTER TABLE "experience-mainpage" ADD "title" jsonb NOT NULL`,
    );
  }
}
