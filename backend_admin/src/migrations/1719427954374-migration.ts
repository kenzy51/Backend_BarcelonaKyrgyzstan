import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1719427954374 implements MigrationInterface {
    name = 'Migration1719427954374'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "news" ALTER COLUMN "banners" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "news" ALTER COLUMN "videos" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "service-item" ALTER COLUMN "banners" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "museum" ALTER COLUMN "banners" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "museum" ALTER COLUMN "videos" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "cafe" ALTER COLUMN "banners" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "cafe" ALTER COLUMN "videos" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "hotel" ALTER COLUMN "banners" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "hotel" ALTER COLUMN "videos" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "kindergarten" ALTER COLUMN "banners" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "kindergarten" ALTER COLUMN "videos" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "mall" ALTER COLUMN "banners" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "mall" ALTER COLUMN "videos" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "school" ALTER COLUMN "banners" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "school" ALTER COLUMN "videos" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "camp" ALTER COLUMN "banners" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "camp" ALTER COLUMN "videos" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "the-project" ALTER COLUMN "banners" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "the-project" ALTER COLUMN "videos" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "clinic" ALTER COLUMN "banners" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "clinic" ALTER COLUMN "videos" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "championship" ALTER COLUMN "videos" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "project" ALTER COLUMN "banners" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "project" ALTER COLUMN "videos" DROP DEFAULT`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "project" ALTER COLUMN "videos" SET DEFAULT '{}'`);
        await queryRunner.query(`ALTER TABLE "project" ALTER COLUMN "banners" SET DEFAULT '{}'`);
        await queryRunner.query(`ALTER TABLE "championship" ALTER COLUMN "videos" SET DEFAULT '{}'`);
        await queryRunner.query(`ALTER TABLE "clinic" ALTER COLUMN "videos" SET DEFAULT '{}'`);
        await queryRunner.query(`ALTER TABLE "clinic" ALTER COLUMN "banners" SET DEFAULT '{}'`);
        await queryRunner.query(`ALTER TABLE "the-project" ALTER COLUMN "videos" SET DEFAULT '{}'`);
        await queryRunner.query(`ALTER TABLE "the-project" ALTER COLUMN "banners" SET DEFAULT '{}'`);
        await queryRunner.query(`ALTER TABLE "camp" ALTER COLUMN "videos" SET DEFAULT '{}'`);
        await queryRunner.query(`ALTER TABLE "camp" ALTER COLUMN "banners" SET DEFAULT '{}'`);
        await queryRunner.query(`ALTER TABLE "school" ALTER COLUMN "videos" SET DEFAULT '{}'`);
        await queryRunner.query(`ALTER TABLE "school" ALTER COLUMN "banners" SET DEFAULT '{}'`);
        await queryRunner.query(`ALTER TABLE "mall" ALTER COLUMN "videos" SET DEFAULT '{}'`);
        await queryRunner.query(`ALTER TABLE "mall" ALTER COLUMN "banners" SET DEFAULT '{}'`);
        await queryRunner.query(`ALTER TABLE "kindergarten" ALTER COLUMN "videos" SET DEFAULT '{}'`);
        await queryRunner.query(`ALTER TABLE "kindergarten" ALTER COLUMN "banners" SET DEFAULT '{}'`);
        await queryRunner.query(`ALTER TABLE "hotel" ALTER COLUMN "videos" SET DEFAULT '{}'`);
        await queryRunner.query(`ALTER TABLE "hotel" ALTER COLUMN "banners" SET DEFAULT '{}'`);
        await queryRunner.query(`ALTER TABLE "cafe" ALTER COLUMN "videos" SET DEFAULT '{}'`);
        await queryRunner.query(`ALTER TABLE "cafe" ALTER COLUMN "banners" SET DEFAULT '{}'`);
        await queryRunner.query(`ALTER TABLE "museum" ALTER COLUMN "videos" SET DEFAULT '{}'`);
        await queryRunner.query(`ALTER TABLE "museum" ALTER COLUMN "banners" SET DEFAULT '{}'`);
        await queryRunner.query(`ALTER TABLE "service-item" ALTER COLUMN "banners" SET DEFAULT '{}'`);
        await queryRunner.query(`ALTER TABLE "news" ALTER COLUMN "videos" SET DEFAULT '{}'`);
        await queryRunner.query(`ALTER TABLE "news" ALTER COLUMN "banners" SET DEFAULT '{}'`);
    }

}
