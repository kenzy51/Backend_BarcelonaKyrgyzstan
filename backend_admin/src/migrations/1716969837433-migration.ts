import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1716969837433 implements MigrationInterface {
    name = 'Migration1716969837433'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "hotel" ALTER COLUMN "videos" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "hotel" ALTER COLUMN "videos" SET NOT NULL`);
    }

}
