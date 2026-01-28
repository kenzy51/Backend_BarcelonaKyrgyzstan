import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1706255840556 implements MigrationInterface {
  name = 'Migration1706255840556';
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "apartment" DROP COLUMN "total"`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "apartment" ADD "total" integer NOT NULL`,
    );
  }
}
