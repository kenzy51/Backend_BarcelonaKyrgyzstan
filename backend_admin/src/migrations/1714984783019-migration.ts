import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1714984783019 implements MigrationInterface {
    name = 'Migration1714984783019'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "championship" DROP COLUMN "images"`);
        await queryRunner.query(`ALTER TABLE "service-item" ADD "championshipId" integer`);
        await queryRunner.query(`CREATE INDEX "IDX_e79f8cdca5ecbff74982bfcb65" ON "service-item" ("championshipId") `);
        await queryRunner.query(`ALTER TABLE "service-item" ADD CONSTRAINT "FK_e79f8cdca5ecbff74982bfcb650" FOREIGN KEY ("championshipId") REFERENCES "championship"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "service-item" DROP CONSTRAINT "FK_e79f8cdca5ecbff74982bfcb650"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_e79f8cdca5ecbff74982bfcb65"`);
        await queryRunner.query(`ALTER TABLE "service-item" DROP COLUMN "championshipId"`);
        await queryRunner.query(`ALTER TABLE "championship" ADD "images" text array NOT NULL`);
    }

}
