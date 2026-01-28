import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1716729127039 implements MigrationInterface {
    name = 'Migration1716729127039'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "vacancy-reply" ADD "name" character varying`);
        await queryRunner.query(`ALTER TABLE "banner" ALTER COLUMN "link" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "news" ALTER COLUMN "banners" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "news" ALTER COLUMN "banners" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "banner" ALTER COLUMN "link" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "vacancy-reply" DROP COLUMN "name"`);
    }

}
