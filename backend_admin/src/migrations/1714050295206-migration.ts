import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1714050295206 implements MigrationInterface {
  name = 'Migration1714050295206';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "the-project" DROP CONSTRAINT "UQ_01711ce96f2115efd8743c4c2ad"`,
    );
    await queryRunner.query(`ALTER TABLE "the-project" DROP COLUMN "title"`);
    await queryRunner.query(
      `ALTER TABLE "the-project" ADD "title" jsonb NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "the-project" DROP COLUMN "description"`,
    );
    await queryRunner.query(
      `ALTER TABLE "the-project" ADD "description" jsonb NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "the-project" DROP COLUMN "description"`,
    );
    await queryRunner.query(
      `ALTER TABLE "the-project" ADD "description" character varying NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE "the-project" DROP COLUMN "title"`);
    await queryRunner.query(
      `ALTER TABLE "the-project" ADD "title" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "the-project" ADD CONSTRAINT "UQ_01711ce96f2115efd8743c4c2ad" UNIQUE ("title")`,
    );
  }
}
