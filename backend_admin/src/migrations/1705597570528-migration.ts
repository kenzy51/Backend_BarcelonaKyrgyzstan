import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1705597570528 implements MigrationInterface {
  name = 'Migration1705597570528';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "project" ALTER COLUMN "video" DROP NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "project" ALTER COLUMN "video" SET NOT NULL`,
    );
  }
}
