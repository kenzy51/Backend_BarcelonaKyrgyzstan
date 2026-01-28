import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1717499624208 implements MigrationInterface {
    name = 'Migration1717499624208'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "banner-lang-relation" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "enId" integer, "ruId" integer, "kyId" integer, CONSTRAINT "PK_6bbab83e9dc8510aadb895e7a2c" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "video-lang-relation" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "enId" integer, "ruId" integer, "kyId" integer, CONSTRAINT "PK_374f0e3e4bde3e919efd4e087b2" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" DROP COLUMN "banners"`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" DROP COLUMN "videos"`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" ADD "leftBannerId" integer`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" ADD CONSTRAINT "UQ_3d19f666a3b6e814b75505fbc25" UNIQUE ("leftBannerId")`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" ADD "centerBannerId" integer`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" ADD CONSTRAINT "UQ_805ba836879dcd4866ecd18cb37" UNIQUE ("centerBannerId")`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" ADD "rightBannerId" integer`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" ADD CONSTRAINT "UQ_7688f2ec868593756fc4c32495d" UNIQUE ("rightBannerId")`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" ADD "videosId" integer`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" ADD CONSTRAINT "UQ_6286fad79626eb0dac18311e718" UNIQUE ("videosId")`);
        await queryRunner.query(`ALTER TABLE "banner-lang-relation" ADD CONSTRAINT "FK_767f61c0480b1c20597be00e495" FOREIGN KEY ("enId") REFERENCES "banner"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "banner-lang-relation" ADD CONSTRAINT "FK_f4f4cbcd19f13df212c3b129861" FOREIGN KEY ("ruId") REFERENCES "banner"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "banner-lang-relation" ADD CONSTRAINT "FK_85f5389a06a588e7006d0f20f42" FOREIGN KEY ("kyId") REFERENCES "banner"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "video-lang-relation" ADD CONSTRAINT "FK_385063c543ebfd3741af6c69f8c" FOREIGN KEY ("enId") REFERENCES "video"("id") ON DELETE SET NULL ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "video-lang-relation" ADD CONSTRAINT "FK_a53e7c0557db49ed80ce672aa4c" FOREIGN KEY ("ruId") REFERENCES "video"("id") ON DELETE SET NULL ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "video-lang-relation" ADD CONSTRAINT "FK_982c42203c1d091e55c3a87cef0" FOREIGN KEY ("kyId") REFERENCES "video"("id") ON DELETE SET NULL ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" ADD CONSTRAINT "FK_3d19f666a3b6e814b75505fbc25" FOREIGN KEY ("leftBannerId") REFERENCES "banner-lang-relation"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" ADD CONSTRAINT "FK_805ba836879dcd4866ecd18cb37" FOREIGN KEY ("centerBannerId") REFERENCES "banner-lang-relation"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" ADD CONSTRAINT "FK_7688f2ec868593756fc4c32495d" FOREIGN KEY ("rightBannerId") REFERENCES "banner-lang-relation"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" ADD CONSTRAINT "FK_6286fad79626eb0dac18311e718" FOREIGN KEY ("videosId") REFERENCES "video-lang-relation"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "experience-mainpage" DROP CONSTRAINT "FK_6286fad79626eb0dac18311e718"`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" DROP CONSTRAINT "FK_7688f2ec868593756fc4c32495d"`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" DROP CONSTRAINT "FK_805ba836879dcd4866ecd18cb37"`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" DROP CONSTRAINT "FK_3d19f666a3b6e814b75505fbc25"`);
        await queryRunner.query(`ALTER TABLE "video-lang-relation" DROP CONSTRAINT "FK_982c42203c1d091e55c3a87cef0"`);
        await queryRunner.query(`ALTER TABLE "video-lang-relation" DROP CONSTRAINT "FK_a53e7c0557db49ed80ce672aa4c"`);
        await queryRunner.query(`ALTER TABLE "video-lang-relation" DROP CONSTRAINT "FK_385063c543ebfd3741af6c69f8c"`);
        await queryRunner.query(`ALTER TABLE "banner-lang-relation" DROP CONSTRAINT "FK_85f5389a06a588e7006d0f20f42"`);
        await queryRunner.query(`ALTER TABLE "banner-lang-relation" DROP CONSTRAINT "FK_f4f4cbcd19f13df212c3b129861"`);
        await queryRunner.query(`ALTER TABLE "banner-lang-relation" DROP CONSTRAINT "FK_767f61c0480b1c20597be00e495"`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" DROP CONSTRAINT "UQ_6286fad79626eb0dac18311e718"`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" DROP COLUMN "videosId"`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" DROP CONSTRAINT "UQ_7688f2ec868593756fc4c32495d"`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" DROP COLUMN "rightBannerId"`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" DROP CONSTRAINT "UQ_805ba836879dcd4866ecd18cb37"`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" DROP COLUMN "centerBannerId"`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" DROP CONSTRAINT "UQ_3d19f666a3b6e814b75505fbc25"`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" DROP COLUMN "leftBannerId"`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" ADD "videos" jsonb DEFAULT '{}'`);
        await queryRunner.query(`ALTER TABLE "experience-mainpage" ADD "banners" jsonb NOT NULL`);
        await queryRunner.query(`DROP TABLE "video-lang-relation"`);
        await queryRunner.query(`DROP TABLE "banner-lang-relation"`);
    }

}
