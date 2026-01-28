import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1716971093080 implements MigrationInterface {
    name = 'Migration1716971093080'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "service-item" DROP COLUMN "description"`);
        await queryRunner.query(`ALTER TABLE "museum" DROP COLUMN "description"`);
        await queryRunner.query(`ALTER TABLE "cafe" DROP COLUMN "description"`);
        await queryRunner.query(`ALTER TABLE "hotel" DROP COLUMN "description"`);
        await queryRunner.query(`ALTER TABLE "kindergarten" DROP COLUMN "description"`);
        await queryRunner.query(`ALTER TABLE "mall" DROP COLUMN "description"`);
        await queryRunner.query(`ALTER TABLE "school-management" DROP COLUMN "description"`);
        await queryRunner.query(`ALTER TABLE "school" DROP COLUMN "description"`);
        await queryRunner.query(`ALTER TABLE "camp" DROP COLUMN "description"`);
        await queryRunner.query(`ALTER TABLE "the-project" DROP COLUMN "description"`);
        await queryRunner.query(`ALTER TABLE "info-page" DROP COLUMN "description"`);
        await queryRunner.query(`ALTER TABLE "clinic" DROP COLUMN "description"`);
        await queryRunner.query(`ALTER TABLE "championship" DROP COLUMN "description"`);
        await queryRunner.query(`ALTER TABLE "project" DROP COLUMN "description"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "project" ADD "description" jsonb NOT NULL`);
        await queryRunner.query(`ALTER TABLE "championship" ADD "description" jsonb NOT NULL`);
        await queryRunner.query(`ALTER TABLE "clinic" ADD "description" jsonb NOT NULL`);
        await queryRunner.query(`ALTER TABLE "info-page" ADD "description" jsonb NOT NULL`);
        await queryRunner.query(`ALTER TABLE "the-project" ADD "description" jsonb NOT NULL`);
        await queryRunner.query(`ALTER TABLE "camp" ADD "description" jsonb NOT NULL`);
        await queryRunner.query(`ALTER TABLE "school" ADD "description" jsonb NOT NULL`);
        await queryRunner.query(`ALTER TABLE "school-management" ADD "description" jsonb NOT NULL`);
        await queryRunner.query(`ALTER TABLE "mall" ADD "description" jsonb NOT NULL`);
        await queryRunner.query(`ALTER TABLE "kindergarten" ADD "description" jsonb NOT NULL`);
        await queryRunner.query(`ALTER TABLE "hotel" ADD "description" jsonb NOT NULL`);
        await queryRunner.query(`ALTER TABLE "cafe" ADD "description" jsonb NOT NULL`);
        await queryRunner.query(`ALTER TABLE "museum" ADD "description" jsonb NOT NULL`);
        await queryRunner.query(`ALTER TABLE "service-item" ADD "description" jsonb NOT NULL`);
    }

}
