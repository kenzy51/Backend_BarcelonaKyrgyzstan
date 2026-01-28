import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1714207822460 implements MigrationInterface {
  name = 'Migration1714207822460';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "the-project" ADD "text" jsonb NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "the-project" DROP COLUMN "text"`);
  }
}
