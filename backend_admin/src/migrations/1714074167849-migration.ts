import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1714074167849 implements MigrationInterface {
  name = 'Migration1714074167849';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "service-item" RENAME COLUMN "banner" TO "banners"`,
    );
    await queryRunner.query(
      `CREATE TABLE "video" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "video" character varying NOT NULL, "preview_path" character varying, CONSTRAINT "PK_1a2f3856250765d72e7e1636c8e" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(`ALTER TABLE "news" DROP COLUMN "banner"`);
    await queryRunner.query(`ALTER TABLE "news" DROP COLUMN "video"`);
    await queryRunner.query(`ALTER TABLE "news" DROP COLUMN "preview_path"`);
    await queryRunner.query(`ALTER TABLE "museum" DROP COLUMN "banner"`);
    await queryRunner.query(
      `ALTER TABLE "museum" DROP COLUMN IF EXISTS "video"`,
    );
    await queryRunner.query(`ALTER TABLE "museum" DROP COLUMN "preview_path"`);
    await queryRunner.query(`ALTER TABLE "cafe" DROP COLUMN "banner"`);
    await queryRunner.query(`ALTER TABLE "cafe" DROP COLUMN "video"`);
    await queryRunner.query(`ALTER TABLE "cafe" DROP COLUMN "preview_path"`);
    await queryRunner.query(`ALTER TABLE "hotel" DROP COLUMN "banner"`);
    await queryRunner.query(`ALTER TABLE "hotel" DROP COLUMN "video"`);
    await queryRunner.query(`ALTER TABLE "hotel" DROP COLUMN "preview_path"`);
    await queryRunner.query(
      `ALTER TABLE "kindergarten" DROP COLUMN IF EXISTS "banner"`,
    );
    await queryRunner.query(
      `ALTER TABLE "kindergarten" DROP COLUMN IF EXISTS "video"`,
    );
    await queryRunner.query(
      `ALTER TABLE "kindergarten" DROP COLUMN "preview_path"`,
    );
    await queryRunner.query(`ALTER TABLE "mall" DROP COLUMN "banner"`);
    await queryRunner.query(`ALTER TABLE "mall" DROP COLUMN "video"`);
    await queryRunner.query(`ALTER TABLE "mall" DROP COLUMN "preview_path"`);
    await queryRunner.query(`ALTER TABLE "school" DROP COLUMN "banner"`);
    await queryRunner.query(`ALTER TABLE "school" DROP COLUMN "video"`);
    await queryRunner.query(`ALTER TABLE "school" DROP COLUMN "preview_path"`);
    await queryRunner.query(`ALTER TABLE "camp" DROP COLUMN "banner"`);
    await queryRunner.query(`ALTER TABLE "camp" DROP COLUMN "video"`);
    await queryRunner.query(`ALTER TABLE "camp" DROP COLUMN "preview_path"`);
    await queryRunner.query(`ALTER TABLE "the-project" DROP COLUMN "video"`);
    await queryRunner.query(`ALTER TABLE "the-project" DROP COLUMN "banner"`);
    await queryRunner.query(`ALTER TABLE "project" DROP COLUMN "banner"`);
    await queryRunner.query(`ALTER TABLE "project" DROP COLUMN "video"`);
    await queryRunner.query(`ALTER TABLE "project" DROP COLUMN "preview_path"`);
    await queryRunner.query(
      `ALTER TABLE "news" ADD "banners" jsonb NOT NULL DEFAULT '{}'`,
    );
    await queryRunner.query(
      `ALTER TABLE "news" ADD "videos" jsonb NOT NULL DEFAULT '{}'`,
    );
    await queryRunner.query(
      `ALTER TABLE "museum" ADD "banners" jsonb NOT NULL DEFAULT '{}'`,
    );
    await queryRunner.query(
      `ALTER TABLE "museum" ADD "videos" jsonb NOT NULL DEFAULT '{}'`,
    );
    await queryRunner.query(
      `ALTER TABLE "cafe" ADD "banners" jsonb NOT NULL DEFAULT '{}'`,
    );
    await queryRunner.query(
      `ALTER TABLE "cafe" ADD "videos" jsonb NOT NULL DEFAULT '{}'`,
    );
    await queryRunner.query(
      `ALTER TABLE "hotel" ADD "banners" jsonb NOT NULL DEFAULT '{}'`,
    );
    await queryRunner.query(
      `ALTER TABLE "hotel" ADD "videos" jsonb NOT NULL DEFAULT '{}'`,
    );
    await queryRunner.query(
      `ALTER TABLE "kindergarten" ADD "banners" jsonb NOT NULL DEFAULT '{}'`,
    );
    await queryRunner.query(
      `ALTER TABLE "kindergarten" ADD "videos" jsonb NOT NULL DEFAULT '{}'`,
    );
    await queryRunner.query(
      `ALTER TABLE "mall" ADD "banners" jsonb NOT NULL DEFAULT '{}'`,
    );
    await queryRunner.query(
      `ALTER TABLE "mall" ADD "videos" jsonb NOT NULL DEFAULT '{}'`,
    );
    await queryRunner.query(
      `ALTER TABLE "school" ADD "banners" jsonb NOT NULL DEFAULT '{}'`,
    );
    await queryRunner.query(
      `ALTER TABLE "school" ADD "videos" jsonb NOT NULL DEFAULT '{}'`,
    );
    await queryRunner.query(
      `ALTER TABLE "camp" ADD "banners" jsonb NOT NULL DEFAULT '{}'`,
    );
    await queryRunner.query(
      `ALTER TABLE "camp" ADD "videos" jsonb NOT NULL DEFAULT '{}'`,
    );
    await queryRunner.query(
      `ALTER TABLE "the-project" ADD "banners" jsonb NOT NULL DEFAULT '{}'`,
    );
    await queryRunner.query(
      `ALTER TABLE "the-project" ADD "videos" jsonb NOT NULL DEFAULT '{}'`,
    );
    await queryRunner.query(
      `ALTER TABLE "project" ADD "banners" jsonb NOT NULL DEFAULT '{}'`,
    );
    await queryRunner.query(
      `ALTER TABLE "project" ADD "videos" jsonb NOT NULL DEFAULT '{}'`,
    );
    await queryRunner.query(
      `ALTER TABLE "banner" ALTER COLUMN "title" DROP NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE "service-item" DROP COLUMN "banners"`);
    await queryRunner.query(
      `ALTER TABLE "service-item" ADD "banners" jsonb NOT NULL DEFAULT '{}'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "service-item" DROP COLUMN "banners"`);
    await queryRunner.query(
      `ALTER TABLE "service-item" ADD "banners" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "banner" ALTER COLUMN "title" SET NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE "project" DROP COLUMN "videos"`);
    await queryRunner.query(`ALTER TABLE "project" DROP COLUMN "banners"`);
    await queryRunner.query(`ALTER TABLE "the-project" DROP COLUMN "videos"`);
    await queryRunner.query(`ALTER TABLE "the-project" DROP COLUMN "banners"`);
    await queryRunner.query(`ALTER TABLE "camp" DROP COLUMN "videos"`);
    await queryRunner.query(`ALTER TABLE "camp" DROP COLUMN "banners"`);
    await queryRunner.query(`ALTER TABLE "school" DROP COLUMN "videos"`);
    await queryRunner.query(`ALTER TABLE "school" DROP COLUMN "banners"`);
    await queryRunner.query(`ALTER TABLE "mall" DROP COLUMN "videos"`);
    await queryRunner.query(`ALTER TABLE "mall" DROP COLUMN "banners"`);
    await queryRunner.query(`ALTER TABLE "kindergarten" DROP COLUMN "videos"`);
    await queryRunner.query(`ALTER TABLE "kindergarten" DROP COLUMN "banners"`);
    await queryRunner.query(`ALTER TABLE "hotel" DROP COLUMN "videos"`);
    await queryRunner.query(`ALTER TABLE "hotel" DROP COLUMN "banners"`);
    await queryRunner.query(`ALTER TABLE "cafe" DROP COLUMN "videos"`);
    await queryRunner.query(`ALTER TABLE "cafe" DROP COLUMN "banners"`);
    await queryRunner.query(`ALTER TABLE "museum" DROP COLUMN "videos"`);
    await queryRunner.query(`ALTER TABLE "museum" DROP COLUMN "banners"`);
    await queryRunner.query(`ALTER TABLE "news" DROP COLUMN "videos"`);
    await queryRunner.query(`ALTER TABLE "news" DROP COLUMN "banners"`);
    await queryRunner.query(
      `ALTER TABLE "project" ADD "preview_path" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "project" ADD "video" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "project" ADD "banner" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "the-project" ADD "banner" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "the-project" ADD "video" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "camp" ADD "preview_path" character varying`,
    );
    await queryRunner.query(`ALTER TABLE "camp" ADD "video" character varying`);
    await queryRunner.query(
      `ALTER TABLE "camp" ADD "banner" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "school" ADD "preview_path" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "school" ADD "video" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "school" ADD "banner" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "mall" ADD "preview_path" character varying`,
    );
    await queryRunner.query(`ALTER TABLE "mall" ADD "video" character varying`);
    await queryRunner.query(
      `ALTER TABLE "mall" ADD "banner" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "kindergarten" ADD "preview_path" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "kindergarten" ADD "video" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "kindergarten" ADD "banner" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "hotel" ADD "preview_path" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "hotel" ADD "video" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "hotel" ADD "banner" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "cafe" ADD "preview_path" character varying`,
    );
    await queryRunner.query(`ALTER TABLE "cafe" ADD "video" character varying`);
    await queryRunner.query(
      `ALTER TABLE "cafe" ADD "banner" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "museum" ADD "preview_path" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "museum" ADD "video" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "museum" ADD "banner" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "news" ADD "preview_path" character varying`,
    );
    await queryRunner.query(`ALTER TABLE "news" ADD "video" character varying`);
    await queryRunner.query(
      `ALTER TABLE "news" ADD "banner" character varying NOT NULL`,
    );
    await queryRunner.query(`DROP TABLE "video"`);
    await queryRunner.query(
      `ALTER TABLE "service-item" RENAME COLUMN "banners" TO "banner"`,
    );
  }
}
