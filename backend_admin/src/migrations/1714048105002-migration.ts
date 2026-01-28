import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1714048105002 implements MigrationInterface {
  name = 'Migration1714048105002';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "the-project" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "title" character varying NOT NULL, "description" character varying NOT NULL, "video" character varying NOT NULL, "banner" character varying NOT NULL, "images" text array NOT NULL, CONSTRAINT "UQ_01711ce96f2115efd8743c4c2ad" UNIQUE ("title"), CONSTRAINT "PK_b554a5fb9c97784962cb197698d" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "the-project"`);
  }
}
