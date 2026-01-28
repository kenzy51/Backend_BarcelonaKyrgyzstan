import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1714053145410 implements MigrationInterface {
  name = 'Migration1714053145410';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "kindergarten" ALTER COLUMN "video" DROP NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "kindergarten" ALTER COLUMN "video" SET NOT NULL`,
    );
  }
}
