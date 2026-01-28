import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateBannerTable1612345678901 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS banner (
                "id" SERIAL PRIMARY KEY,
                "title" VARCHAR NOT NULL,
                "description" VARCHAR NOT NULL,
                "banner" VARCHAR NOT NULL,
                "link" VARCHAR NOT NULL, 
                "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
            )
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS banner`);
  }
}
