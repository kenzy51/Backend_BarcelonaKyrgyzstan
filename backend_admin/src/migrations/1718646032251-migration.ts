import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1718646032251 implements MigrationInterface {
    name = 'Migration1718646032251'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" DROP CONSTRAINT "FK_6c4dd8e21a4e8131d8a66e430c0"`);
        await queryRunner.query(`ALTER TABLE "user" ADD CONSTRAINT "FK_6c4dd8e21a4e8131d8a66e430c0" FOREIGN KEY ("verificationId") REFERENCES "userVerification"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" DROP CONSTRAINT "FK_6c4dd8e21a4e8131d8a66e430c0"`);
        await queryRunner.query(`ALTER TABLE "user" ADD CONSTRAINT "FK_6c4dd8e21a4e8131d8a66e430c0" FOREIGN KEY ("verificationId") REFERENCES "userVerification"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

}
