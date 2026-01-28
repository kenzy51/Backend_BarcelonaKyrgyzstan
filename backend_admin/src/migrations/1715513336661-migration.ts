import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1715513336661 implements MigrationInterface {
  name = 'Migration1715513336661';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "school-management" DROP COLUMN "firstname"`,
    );
    await queryRunner.query(
      `ALTER TABLE "school-management" ADD "firstname" jsonb NOT NULL DEFAULT '{}'`,
    );
    await queryRunner.query(
      `ALTER TABLE "school-management" DROP COLUMN "lastname"`,
    );
    await queryRunner.query(
      `ALTER TABLE "school-management" ADD "lastname" jsonb NOT NULL DEFAULT '{}'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "school-management" DROP COLUMN "lastname"`,
    );
    await queryRunner.query(
      `ALTER TABLE "school-management" ADD "lastname" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "school-management" DROP COLUMN "firstname"`,
    );
    await queryRunner.query(
      `ALTER TABLE "school-management" ADD "firstname" character varying NOT NULL`,
    );
  }
}
