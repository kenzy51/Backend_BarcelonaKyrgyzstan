import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1718642095630 implements MigrationInterface {
    name = 'Migration1718642095630'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "shipping-address" ALTER COLUMN "city" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "shipping-address" ALTER COLUMN "street" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "shipping-address" ALTER COLUMN "house" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "shipping-address" ALTER COLUMN "house" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "shipping-address" ALTER COLUMN "street" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "shipping-address" ALTER COLUMN "city" SET NOT NULL`);
    }

}
