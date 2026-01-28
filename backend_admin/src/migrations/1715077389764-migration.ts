import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1715077389764 implements MigrationInterface {
    name = 'Migration1715077389764'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "service-item" ADD "images" text array`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "service-item" DROP COLUMN "images"`);
    }

}
