import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1716969364131 implements MigrationInterface {
    name = 'Migration1716969364131'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "museum" ALTER COLUMN "videos" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "cafe" ALTER COLUMN "videos" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "kindergarten" ALTER COLUMN "videos" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "mall" ALTER COLUMN "videos" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "school" ALTER COLUMN "videos" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" ALTER COLUMN "videos" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "camp" ALTER COLUMN "videos" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "the-project" ALTER COLUMN "videos" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "championship" ALTER COLUMN "videos" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "project" ALTER COLUMN "videos" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "project" ALTER COLUMN "videos" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "championship" ALTER COLUMN "videos" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "the-project" ALTER COLUMN "videos" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "camp" ALTER COLUMN "videos" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" ALTER COLUMN "videos" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "school" ALTER COLUMN "videos" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "mall" ALTER COLUMN "videos" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "kindergarten" ALTER COLUMN "videos" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "cafe" ALTER COLUMN "videos" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "museum" ALTER COLUMN "videos" SET NOT NULL`);
    }

}
