import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1714091806859 implements MigrationInterface {
  name = 'Migration1714091806859';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "contact" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "title" jsonb NOT NULL, "adreses" jsonb NOT NULL, "workingHours" jsonb NOT NULL, "phone" character varying, "type" character varying NOT NULL, "email" character varying, "fax" character varying, "site" jsonb, "note" jsonb, CONSTRAINT "PK_2cbbe00f59ab6b3bb5b8d19f989" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "contact"`);
  }
}
