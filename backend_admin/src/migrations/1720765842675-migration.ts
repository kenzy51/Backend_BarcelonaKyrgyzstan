import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1720765842675 implements MigrationInterface {
    name = 'Migration1720765842675'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "product" ALTER COLUMN "current_price" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "product" ALTER COLUMN "old_price" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "product" ALTER COLUMN "old_price" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "product" ALTER COLUMN "current_price" SET NOT NULL`);
    }

}
