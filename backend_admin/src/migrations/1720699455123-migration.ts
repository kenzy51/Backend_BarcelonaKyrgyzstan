import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1720699455123 implements MigrationInterface {
    name = 'Migration1720699455123'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TYPE "public"."social-network_type_enum" RENAME TO "social-network_type_enum_old"`);
        await queryRunner.query(`CREATE TYPE "public"."social-network_type_enum" AS ENUM('jal-group', 'jalal-abad', 'store', 'bishkek', 'news')`);
        await queryRunner.query(`ALTER TABLE "social-network" ALTER COLUMN "type" TYPE "public"."social-network_type_enum" USING "type"::"text"::"public"."social-network_type_enum"`);
        await queryRunner.query(`DROP TYPE "public"."social-network_type_enum_old"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."social-network_type_enum_old" AS ENUM('bishkek', 'jal-group', 'jalal-abad', 'news')`);
        await queryRunner.query(`ALTER TABLE "social-network" ALTER COLUMN "type" TYPE "public"."social-network_type_enum_old" USING "type"::"text"::"public"."social-network_type_enum_old"`);
        await queryRunner.query(`DROP TYPE "public"."social-network_type_enum"`);
        await queryRunner.query(`ALTER TYPE "public"."social-network_type_enum_old" RENAME TO "social-network_type_enum"`);
    }

}
