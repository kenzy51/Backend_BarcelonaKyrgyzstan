import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1710149999991 implements MigrationInterface {
  name = 'Migration1710149999991';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "product-category" DROP COLUMN "isMain"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "product-category" ADD "isMain" boolean NOT NULL DEFAULT false`,
    );
  }
}
