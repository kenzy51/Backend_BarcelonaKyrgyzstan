import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1714390616936 implements MigrationInterface {
    name = 'Migration1714390616936'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "question-answer" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "question" jsonb NOT NULL, "answer" jsonb NOT NULL, "infoPageId" integer, CONSTRAINT "PK_17f2a3a9ecd0662a78047aaa5a2" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_f2c8e33560919abc2ef9723d99" ON "question-answer" ("infoPageId") `);
        await queryRunner.query(`ALTER TABLE "question-answer" ADD CONSTRAINT "FK_f2c8e33560919abc2ef9723d991" FOREIGN KEY ("infoPageId") REFERENCES "info-page"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "question-answer" DROP CONSTRAINT "FK_f2c8e33560919abc2ef9723d991"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_f2c8e33560919abc2ef9723d99"`);
        await queryRunner.query(`DROP TABLE "question-answer"`);
    }

}
