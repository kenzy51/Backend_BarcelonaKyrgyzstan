import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1719345313074 implements MigrationInterface {
    name = 'Migration1719345313074'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "service-item" ADD "description" jsonb`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "service-item" DROP COLUMN "description"`);
    }

}
