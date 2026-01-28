import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1715086775749 implements MigrationInterface {
    name = 'Migration1715086775749'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "championship" DROP COLUMN "banners"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "championship" ADD "banners" jsonb NOT NULL DEFAULT '[]'`);
    }

}
