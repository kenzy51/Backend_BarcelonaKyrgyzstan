import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1716966940001 implements MigrationInterface {
    name = 'Migration1716966940001'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "clinic" ALTER COLUMN "videos" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "clinic" ALTER COLUMN "videos" SET NOT NULL`);
    }

}
