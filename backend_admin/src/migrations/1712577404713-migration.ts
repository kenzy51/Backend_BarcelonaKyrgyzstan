import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1712577404713 implements MigrationInterface {
  name = 'Migration1712577404713';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "experience-mainpage" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "title" jsonb NOT NULL, "description" jsonb, "banner" jsonb NOT NULL, "link" character varying NOT NULL, CONSTRAINT "PK_03211ad67ba9be629d844de06aa" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "experience-mainpage"`);
  }
}
