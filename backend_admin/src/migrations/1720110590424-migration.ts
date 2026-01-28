import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1720110590424 implements MigrationInterface {
    name = 'Migration1720110590424'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" RENAME COLUMN "x_id" TO "phone"`);
        await queryRunner.query(`ALTER TABLE "user" RENAME CONSTRAINT "UQ_1ddca900cf48538f6220b1baaf9" TO "UQ_8e1f623798118e629b46a9e6299"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" RENAME CONSTRAINT "UQ_8e1f623798118e629b46a9e6299" TO "UQ_1ddca900cf48538f6220b1baaf9"`);
        await queryRunner.query(`ALTER TABLE "user" RENAME COLUMN "phone" TO "x_id"`);
    }

}
