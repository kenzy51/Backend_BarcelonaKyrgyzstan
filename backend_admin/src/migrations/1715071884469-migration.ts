import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1715071884469 implements MigrationInterface {
    name = 'Migration1715071884469'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "service-item" ADD "table" jsonb`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "service-item" DROP COLUMN "table"`);
    }

}
