import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1715190483064 implements MigrationInterface {
    name = 'Migration1715190483064'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" ADD "gg_id" character varying`);
        await queryRunner.query(`ALTER TABLE "user" ADD CONSTRAINT "UQ_817e8be7a3c42c0d384f4ac8033" UNIQUE ("gg_id")`);
        await queryRunner.query(`ALTER TABLE "user" ADD "x_id" character varying`);
        await queryRunner.query(`ALTER TABLE "user" ADD CONSTRAINT "UQ_1ddca900cf48538f6220b1baaf9" UNIQUE ("x_id")`);
        await queryRunner.query(`ALTER TABLE "user" ADD "fb_id" character varying`);
        await queryRunner.query(`ALTER TABLE "user" ADD CONSTRAINT "UQ_b627ec4983d85cdab95fed4819c" UNIQUE ("fb_id")`);
        await queryRunner.query(`ALTER TABLE "user" ADD "providers" character varying array NOT NULL DEFAULT '{local}'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "providers"`);
        await queryRunner.query(`ALTER TABLE "user" DROP CONSTRAINT "UQ_b627ec4983d85cdab95fed4819c"`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "fb_id"`);
        await queryRunner.query(`ALTER TABLE "user" DROP CONSTRAINT "UQ_1ddca900cf48538f6220b1baaf9"`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "x_id"`);
        await queryRunner.query(`ALTER TABLE "user" DROP CONSTRAINT "UQ_817e8be7a3c42c0d384f4ac8033"`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "gg_id"`);
    }

}
