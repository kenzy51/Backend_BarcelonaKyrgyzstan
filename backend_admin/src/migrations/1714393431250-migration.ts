import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1714393431250 implements MigrationInterface {
    name = 'Migration1714393431250'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "question-answer" DROP CONSTRAINT "FK_f2c8e33560919abc2ef9723d991"`);
        await queryRunner.query(`ALTER TABLE "question-answer" ALTER COLUMN "infoPageId" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "question-answer" ADD CONSTRAINT "FK_f2c8e33560919abc2ef9723d991" FOREIGN KEY ("infoPageId") REFERENCES "info-page"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "question-answer" DROP CONSTRAINT "FK_f2c8e33560919abc2ef9723d991"`);
        await queryRunner.query(`ALTER TABLE "question-answer" ALTER COLUMN "infoPageId" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "question-answer" ADD CONSTRAINT "FK_f2c8e33560919abc2ef9723d991" FOREIGN KEY ("infoPageId") REFERENCES "info-page"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

}
