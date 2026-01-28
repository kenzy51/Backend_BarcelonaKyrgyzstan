import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1714892503952 implements MigrationInterface {
    name = 'Migration1714892503952'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TYPE "public"."social-network_social_network_type_enum" RENAME TO "social-network_social_network_type_enum_old"`);
        await queryRunner.query(`CREATE TYPE "public"."social-network_social_network_type_enum" AS ENUM('facebook', 'instagram', 'twitter', 'youtube')`);
        await queryRunner.query(`ALTER TABLE "social-network" ALTER COLUMN "social_network_type" TYPE "public"."social-network_social_network_type_enum" USING "social_network_type"::"text"::"public"."social-network_social_network_type_enum"`);
        await queryRunner.query(`DROP TYPE "public"."social-network_social_network_type_enum_old"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."social-network_social_network_type_enum_old" AS ENUM('facebook', 'instagram', 'twitter')`);
        await queryRunner.query(`ALTER TABLE "social-network" ALTER COLUMN "social_network_type" TYPE "public"."social-network_social_network_type_enum_old" USING "social_network_type"::"text"::"public"."social-network_social_network_type_enum_old"`);
        await queryRunner.query(`DROP TYPE "public"."social-network_social_network_type_enum"`);
        await queryRunner.query(`ALTER TYPE "public"."social-network_social_network_type_enum_old" RENAME TO "social-network_social_network_type_enum"`);
    }

}
