import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1715508589125 implements MigrationInterface {
    name = 'Migration1715508589125'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "news" ALTER COLUMN "videos" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "news" ALTER COLUMN "videos" SET NOT NULL`);
    }

}
