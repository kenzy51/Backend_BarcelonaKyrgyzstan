import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1718644371760 implements MigrationInterface {
    name = 'Migration1718644371760'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "shipping-address" DROP CONSTRAINT "FK_4e2d43149fab53d0b12487cf222"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_4e2d43149fab53d0b12487cf22"`);
        await queryRunner.query(`ALTER TABLE "shipping-address" DROP CONSTRAINT "REL_4e2d43149fab53d0b12487cf22"`);
        await queryRunner.query(`ALTER TABLE "shipping-address" DROP COLUMN "userId"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "shipping-address" ADD "userId" integer`);
        await queryRunner.query(`ALTER TABLE "shipping-address" ADD CONSTRAINT "REL_4e2d43149fab53d0b12487cf22" UNIQUE ("userId")`);
        await queryRunner.query(`CREATE INDEX "IDX_4e2d43149fab53d0b12487cf22" ON "shipping-address" ("userId") `);
        await queryRunner.query(`ALTER TABLE "shipping-address" ADD CONSTRAINT "FK_4e2d43149fab53d0b12487cf222" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

}
