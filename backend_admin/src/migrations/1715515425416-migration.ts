import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1715515425416 implements MigrationInterface {
  name = 'Migration1715515425416';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "contact" DROP COLUMN "phone"`);
    await queryRunner.query(
      `ALTER TABLE "contact" ADD "phone" jsonb NOT NULL DEFAULT '[]'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "contact" DROP COLUMN "phone"`);
    await queryRunner.query(
      `ALTER TABLE "contact" ADD "phone" character varying NOT NULL`,
    );
  }
}
