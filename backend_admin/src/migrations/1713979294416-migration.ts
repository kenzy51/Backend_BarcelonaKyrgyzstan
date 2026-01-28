import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1713979294416 implements MigrationInterface {
  name = 'Migration1713979294416';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "banner" ALTER COLUMN "description" DROP NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "banner" ALTER COLUMN "description" SET NOT NULL`,
    );
  }
}
