import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1716998967314 implements MigrationInterface {
    name = 'Migration1716998967314'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "vacancy-reply" ADD "phone" character varying NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "vacancy-reply" DROP COLUMN "phone"`);
    }

}
