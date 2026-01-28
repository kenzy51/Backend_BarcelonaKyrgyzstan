import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1717116844056 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "product-category" ADD "isMain" boolean NOT NULL DEFAULT false`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "product-category" DROP COLUMN "isMain"`,
    );
  }
}
