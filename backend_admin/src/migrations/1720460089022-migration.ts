import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1720460089022 implements MigrationInterface {
    name = 'Migration1720460089022'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."vacancy-reply_vacancy_reply_type_enum" AS ENUM('barca-experience', 'jalgroup')`);
        await queryRunner.query(`ALTER TABLE "vacancy-reply" ADD "vacancy_reply_type" "public"."vacancy-reply_vacancy_reply_type_enum" NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "vacancy-reply" DROP COLUMN "vacancy_reply_type"`);
        await queryRunner.query(`DROP TYPE "public"."vacancy-reply_vacancy_reply_type_enum"`);
    }

}
