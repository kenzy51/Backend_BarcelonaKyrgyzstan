import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1715521364603 implements MigrationInterface {
    name = 'Migration1715521364603'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."service-item_service_item_type_enum" AS ENUM('cafe', 'hotel', 'mall', 'museum', 'school', 'camp', 'clinic', 'championship')`);
        await queryRunner.query(`ALTER TABLE "service-item" ADD "service_item_type" "public"."service-item_service_item_type_enum" NOT NULL DEFAULT 'cafe'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "service-item" DROP COLUMN "service_item_type"`);
        await queryRunner.query(`DROP TYPE "public"."service-item_service_item_type_enum"`);
    }

}
