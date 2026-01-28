import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1714226623525 implements MigrationInterface {
    name = 'Migration1714226623525'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "the-project" DROP COLUMN "resources"`);
        await queryRunner.query(`ALTER TABLE "the-project" ADD "resources" jsonb NOT NULL DEFAULT '[]'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "the-project" DROP COLUMN "resources"`);
        await queryRunner.query(`ALTER TABLE "the-project" ADD "resources" jsonb array NOT NULL DEFAULT '{}'`);
    }

}
