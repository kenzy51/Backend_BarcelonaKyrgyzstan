import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1717501618584 implements MigrationInterface {
    name = 'Migration1717501618584'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "experience-mainpage" DROP CONSTRAINT "FK_7688f2ec868593756fc4c32495d"`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" DROP CONSTRAINT "FK_805ba836879dcd4866ecd18cb37"`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" DROP CONSTRAINT "FK_3d19f666a3b6e814b75505fbc25"`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" DROP CONSTRAINT "UQ_3d19f666a3b6e814b75505fbc25"`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" DROP CONSTRAINT "UQ_805ba836879dcd4866ecd18cb37"`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" DROP CONSTRAINT "UQ_7688f2ec868593756fc4c32495d"`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" ADD CONSTRAINT "FK_3d19f666a3b6e814b75505fbc25" FOREIGN KEY ("leftBannerId") REFERENCES "banner-lang-relation"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" ADD CONSTRAINT "FK_805ba836879dcd4866ecd18cb37" FOREIGN KEY ("centerBannerId") REFERENCES "banner-lang-relation"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" ADD CONSTRAINT "FK_7688f2ec868593756fc4c32495d" FOREIGN KEY ("rightBannerId") REFERENCES "banner-lang-relation"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "experience-mainpage" DROP CONSTRAINT "FK_7688f2ec868593756fc4c32495d"`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" DROP CONSTRAINT "FK_805ba836879dcd4866ecd18cb37"`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" DROP CONSTRAINT "FK_3d19f666a3b6e814b75505fbc25"`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" ADD CONSTRAINT "UQ_7688f2ec868593756fc4c32495d" UNIQUE ("rightBannerId")`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" ADD CONSTRAINT "UQ_805ba836879dcd4866ecd18cb37" UNIQUE ("centerBannerId")`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" ADD CONSTRAINT "UQ_3d19f666a3b6e814b75505fbc25" UNIQUE ("leftBannerId")`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" ADD CONSTRAINT "FK_3d19f666a3b6e814b75505fbc25" FOREIGN KEY ("leftBannerId") REFERENCES "banner-lang-relation"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" ADD CONSTRAINT "FK_805ba836879dcd4866ecd18cb37" FOREIGN KEY ("centerBannerId") REFERENCES "banner-lang-relation"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" ADD CONSTRAINT "FK_7688f2ec868593756fc4c32495d" FOREIGN KEY ("rightBannerId") REFERENCES "banner-lang-relation"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
