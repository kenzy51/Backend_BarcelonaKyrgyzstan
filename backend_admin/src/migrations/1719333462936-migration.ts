import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1719333462936 implements MigrationInterface {
    name = 'Migration1719333462936'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "service-item" DROP CONSTRAINT "FK_160d4359700c2b9875ed51c3719"`);
        await queryRunner.query(`ALTER TABLE "service-item" ADD CONSTRAINT "FK_160d4359700c2b9875ed51c3719" FOREIGN KEY ("clinicId") REFERENCES "clinic"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "service-item" DROP CONSTRAINT "FK_160d4359700c2b9875ed51c3719"`);
        await queryRunner.query(`ALTER TABLE "service-item" ADD CONSTRAINT "FK_160d4359700c2b9875ed51c3719" FOREIGN KEY ("clinicId") REFERENCES "clinic"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
