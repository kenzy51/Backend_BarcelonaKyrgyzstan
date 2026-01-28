import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1720671856772 implements MigrationInterface {
    name = 'Migration1720671856772'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" ADD "y_id" character varying`);
        await queryRunner.query(`ALTER TABLE "user" ADD CONSTRAINT "UQ_2c697d7981d57491653e532722a" UNIQUE ("y_id")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" DROP CONSTRAINT "UQ_2c697d7981d57491653e532722a"`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "y_id"`);
    }

}
