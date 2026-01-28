import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1714737252413 implements MigrationInterface {
  name = 'Migration1714737252413';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "public"."trainer_role_type_enum" AS ENUM('trainer', 'manager')`,
    );
    await queryRunner.query(
      `ALTER TABLE "trainer" ADD "role_type" "public"."trainer_role_type_enum" NOT NULL DEFAULT 'trainer'`,
    );
    await queryRunner.query(`ALTER TABLE "trainer" DROP COLUMN "firstname"`);
    await queryRunner.query(
      `ALTER TABLE "trainer" ADD "firstname" jsonb NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE "trainer" DROP COLUMN "lastname"`);
    await queryRunner.query(
      `ALTER TABLE "trainer" ADD "lastname" jsonb NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "trainer" DROP COLUMN "lastname"`);
    await queryRunner.query(
      `ALTER TABLE "trainer" ADD "lastname" character varying NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE "trainer" DROP COLUMN "firstname"`);
    await queryRunner.query(
      `ALTER TABLE "trainer" ADD "firstname" character varying NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE "trainer" DROP COLUMN "role_type"`);
    await queryRunner.query(`DROP TYPE "public"."trainer_role_type_enum"`);
  }
}
