import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1719997520112 implements MigrationInterface {
    name = 'Migration1719997520112'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TYPE "public"."info-page_view_type_enum" RENAME TO "info-page_view_type_enum_old"`);
        await queryRunner.query(`CREATE TYPE "public"."info-page_view_type_enum" AS ENUM('barca-experience', 'store', 'jalgroup')`);
        await queryRunner.query(`ALTER TABLE "info-page" ALTER COLUMN "view_type" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "info-page" ALTER COLUMN "view_type" TYPE "public"."info-page_view_type_enum" USING "view_type"::"text"::"public"."info-page_view_type_enum"`);
        await queryRunner.query(`ALTER TABLE "info-page" ALTER COLUMN "view_type" SET DEFAULT 'barca-experience'`);
        await queryRunner.query(`DROP TYPE "public"."info-page_view_type_enum_old"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."info-page_view_type_enum_old" AS ENUM('barca-experience', 'jalgroup')`);
        await queryRunner.query(`ALTER TABLE "info-page" ALTER COLUMN "view_type" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "info-page" ALTER COLUMN "view_type" TYPE "public"."info-page_view_type_enum_old" USING "view_type"::"text"::"public"."info-page_view_type_enum_old"`);
        await queryRunner.query(`ALTER TABLE "info-page" ALTER COLUMN "view_type" SET DEFAULT 'barca-experience'`);
        await queryRunner.query(`DROP TYPE "public"."info-page_view_type_enum"`);
        await queryRunner.query(`ALTER TYPE "public"."info-page_view_type_enum_old" RENAME TO "info-page_view_type_enum"`);
    }

}
