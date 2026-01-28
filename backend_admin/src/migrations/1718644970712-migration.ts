import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1718644970712 implements MigrationInterface {
    name = 'Migration1718644970712'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" DROP CONSTRAINT "FK_217ba147c5de6c107f2fa7fa271"`);
        await queryRunner.query(`ALTER TABLE "shipping-address" ADD "userId" integer`);
        await queryRunner.query(`ALTER TABLE "shipping-address" ADD CONSTRAINT "UQ_4e2d43149fab53d0b12487cf222" UNIQUE ("userId")`);
        await queryRunner.query(`ALTER TABLE "user" ADD CONSTRAINT "FK_217ba147c5de6c107f2fa7fa271" FOREIGN KEY ("addressId") REFERENCES "shipping-address"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "shipping-address" ADD CONSTRAINT "FK_4e2d43149fab53d0b12487cf222" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "shipping-address" DROP CONSTRAINT "FK_4e2d43149fab53d0b12487cf222"`);
        await queryRunner.query(`ALTER TABLE "user" DROP CONSTRAINT "FK_217ba147c5de6c107f2fa7fa271"`);
        await queryRunner.query(`ALTER TABLE "shipping-address" DROP CONSTRAINT "UQ_4e2d43149fab53d0b12487cf222"`);
        await queryRunner.query(`ALTER TABLE "shipping-address" DROP COLUMN "userId"`);
        await queryRunner.query(`ALTER TABLE "user" ADD CONSTRAINT "FK_217ba147c5de6c107f2fa7fa271" FOREIGN KEY ("addressId") REFERENCES "shipping-address"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
