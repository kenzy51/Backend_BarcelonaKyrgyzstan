import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1716235645154 implements MigrationInterface {
    name = 'Migration1716235645154'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."info-page_view_type_enum" AS ENUM('barca-experience', 'jalgroup')`);
        await queryRunner.query(`ALTER TABLE "info-page" ADD "view_type" "public"."info-page_view_type_enum" NOT NULL DEFAULT 'barca-experience'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "info-page" DROP COLUMN "view_type"`);
        await queryRunner.query(`DROP TYPE "public"."info-page_view_type_enum"`);
    }

}
