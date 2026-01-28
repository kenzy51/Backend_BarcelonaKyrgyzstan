import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1715516185472 implements MigrationInterface {
    name = 'Migration1715516185472'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "championship" DROP COLUMN "championship_type"`);
        await queryRunner.query(`DROP TYPE "public"."championship_championship_type_enum"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."championship_championship_type_enum" AS ENUM('jalal-abad', 'bishkek')`);
        await queryRunner.query(`ALTER TABLE "championship" ADD "championship_type" "public"."championship_championship_type_enum" NOT NULL`);
    }

}
