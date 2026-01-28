import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1716235334237 implements MigrationInterface {
    name = 'Migration1716235334237'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TYPE "public"."info-page_info_page_type_enum" RENAME TO "info-page_info_page_type_enum_old"`);
        await queryRunner.query(`CREATE TYPE "public"."info-page_info_page_type_enum" AS ENUM('privacy-policy', 'faq', 'cookies', 'fin-report')`);
        await queryRunner.query(`ALTER TABLE "info-page" ALTER COLUMN "info_page_type" TYPE "public"."info-page_info_page_type_enum" USING "info_page_type"::"text"::"public"."info-page_info_page_type_enum"`);
        await queryRunner.query(`DROP TYPE "public"."info-page_info_page_type_enum_old"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."info-page_info_page_type_enum_old" AS ENUM('privacy-policy', 'faq', 'cookies')`);
        await queryRunner.query(`ALTER TABLE "info-page" ALTER COLUMN "info_page_type" TYPE "public"."info-page_info_page_type_enum_old" USING "info_page_type"::"text"::"public"."info-page_info_page_type_enum_old"`);
        await queryRunner.query(`DROP TYPE "public"."info-page_info_page_type_enum"`);
        await queryRunner.query(`ALTER TYPE "public"."info-page_info_page_type_enum_old" RENAME TO "info-page_info_page_type_enum"`);
    }

}
