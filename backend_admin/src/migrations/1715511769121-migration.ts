import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1715511769121 implements MigrationInterface {
  name = 'Migration1715511769121';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "funder" ALTER COLUMN "name" SET DEFAULT '{}'`,
    );
    await queryRunner.query(`ALTER TABLE "management" DROP COLUMN "firstname"`);
    await queryRunner.query(
      `ALTER TABLE "management" ADD "firstname" jsonb NOT NULL DEFAULT '{}'`,
    );
    await queryRunner.query(`ALTER TABLE "management" DROP COLUMN "lastname"`);
    await queryRunner.query(
      `ALTER TABLE "management" ADD "lastname" jsonb NOT NULL DEFAULT '{}'`,
    );
    await queryRunner.query(
      `ALTER TABLE "management" ALTER COLUMN "description" SET DEFAULT '{}'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "management" ALTER COLUMN "description" DROP DEFAULT`,
    );
    await queryRunner.query(`ALTER TABLE "management" DROP COLUMN "lastname"`);
    await queryRunner.query(
      `ALTER TABLE "management" ADD "lastname" character varying NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE "management" DROP COLUMN "firstname"`);
    await queryRunner.query(
      `ALTER TABLE "management" ADD "firstname" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "funder" ALTER COLUMN "name" DROP DEFAULT`,
    );
  }
}
