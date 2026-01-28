import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1715702951095 implements MigrationInterface {
    name = 'Migration1715702951095'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "news" ADD "newsDate" TIMESTAMP WITH TIME ZONE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "news" DROP COLUMN "newsDate"`);
    }

}
