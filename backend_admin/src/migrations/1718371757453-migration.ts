import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1718371757453 implements MigrationInterface {
    name = 'Migration1718371757453'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "trainer" DROP COLUMN "experience"`);
        await queryRunner.query(`ALTER TABLE "trainer" DROP COLUMN "country"`);
        await queryRunner.query(`DROP TYPE "public"."trainer_country_enum"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."trainer_country_enum" AS ENUM('spain', 'kyrgyzstan')`);
        await queryRunner.query(`ALTER TABLE "trainer" ADD "country" "public"."trainer_country_enum" NOT NULL`);
        await queryRunner.query(`ALTER TABLE "trainer" ADD "experience" integer NOT NULL`);
    }

}
