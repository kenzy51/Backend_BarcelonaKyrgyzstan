import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1715513748281 implements MigrationInterface {
  name = 'Migration1715513748281';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "clinic" DROP COLUMN "clinic_type"`);
    await queryRunner.query(`DROP TYPE "public"."clinic_clinic_type_enum"`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "public"."clinic_clinic_type_enum" AS ENUM('jalal-abad', 'bishkek')`,
    );
    await queryRunner.query(
      `ALTER TABLE "clinic" ADD "clinic_type" "public"."clinic_clinic_type_enum" NOT NULL`,
    );
  }
}
