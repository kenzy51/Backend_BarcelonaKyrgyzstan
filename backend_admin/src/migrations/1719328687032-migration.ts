import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1719328687032 implements MigrationInterface {
    name = 'Migration1719328687032'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "service-item" DROP CONSTRAINT "FK_e79f8cdca5ecbff74982bfcb650"`);
        await queryRunner.query(`ALTER TABLE "service-item" DROP CONSTRAINT "FK_160d4359700c2b9875ed51c3719"`);
        await queryRunner.query(`ALTER TABLE "service-item" DROP CONSTRAINT "FK_6b7c3a19531fc1211eebb7addb4"`);
        await queryRunner.query(`ALTER TABLE "service-item" DROP CONSTRAINT "FK_9cb14cc34ad0f22fab7c140db9d"`);
        await queryRunner.query(`ALTER TABLE "service-item" DROP CONSTRAINT "FK_041ca5c8a4661cf80d0b68a1853"`);
        await queryRunner.query(`ALTER TABLE "service-item" DROP CONSTRAINT "FK_a4802f7835839e27a6fb0cdb1ee"`);
        await queryRunner.query(`ALTER TABLE "service-item" DROP CONSTRAINT "FK_8c7d155954b686a40886739f6a7"`);
        await queryRunner.query(`ALTER TABLE "service-item" DROP CONSTRAINT "FK_8073397cc6f83039370b5bc802a"`);
        await queryRunner.query(`ALTER TABLE "service-item" ADD CONSTRAINT "FK_8073397cc6f83039370b5bc802a" FOREIGN KEY ("cafeId") REFERENCES "cafe"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "service-item" ADD CONSTRAINT "FK_8c7d155954b686a40886739f6a7" FOREIGN KEY ("hotelId") REFERENCES "hotel"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "service-item" ADD CONSTRAINT "FK_a4802f7835839e27a6fb0cdb1ee" FOREIGN KEY ("mallId") REFERENCES "mall"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "service-item" ADD CONSTRAINT "FK_041ca5c8a4661cf80d0b68a1853" FOREIGN KEY ("museumId") REFERENCES "museum"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "service-item" ADD CONSTRAINT "FK_9cb14cc34ad0f22fab7c140db9d" FOREIGN KEY ("schoolId") REFERENCES "school"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "service-item" ADD CONSTRAINT "FK_6b7c3a19531fc1211eebb7addb4" FOREIGN KEY ("campId") REFERENCES "camp"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "service-item" ADD CONSTRAINT "FK_160d4359700c2b9875ed51c3719" FOREIGN KEY ("clinicId") REFERENCES "clinic"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "service-item" ADD CONSTRAINT "FK_e79f8cdca5ecbff74982bfcb650" FOREIGN KEY ("championshipId") REFERENCES "championship"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "service-item" DROP CONSTRAINT "FK_e79f8cdca5ecbff74982bfcb650"`);
        await queryRunner.query(`ALTER TABLE "service-item" DROP CONSTRAINT "FK_160d4359700c2b9875ed51c3719"`);
        await queryRunner.query(`ALTER TABLE "service-item" DROP CONSTRAINT "FK_6b7c3a19531fc1211eebb7addb4"`);
        await queryRunner.query(`ALTER TABLE "service-item" DROP CONSTRAINT "FK_9cb14cc34ad0f22fab7c140db9d"`);
        await queryRunner.query(`ALTER TABLE "service-item" DROP CONSTRAINT "FK_041ca5c8a4661cf80d0b68a1853"`);
        await queryRunner.query(`ALTER TABLE "service-item" DROP CONSTRAINT "FK_a4802f7835839e27a6fb0cdb1ee"`);
        await queryRunner.query(`ALTER TABLE "service-item" DROP CONSTRAINT "FK_8c7d155954b686a40886739f6a7"`);
        await queryRunner.query(`ALTER TABLE "service-item" DROP CONSTRAINT "FK_8073397cc6f83039370b5bc802a"`);
        await queryRunner.query(`ALTER TABLE "service-item" ADD CONSTRAINT "FK_8073397cc6f83039370b5bc802a" FOREIGN KEY ("cafeId") REFERENCES "cafe"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "service-item" ADD CONSTRAINT "FK_8c7d155954b686a40886739f6a7" FOREIGN KEY ("hotelId") REFERENCES "hotel"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "service-item" ADD CONSTRAINT "FK_a4802f7835839e27a6fb0cdb1ee" FOREIGN KEY ("mallId") REFERENCES "mall"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "service-item" ADD CONSTRAINT "FK_041ca5c8a4661cf80d0b68a1853" FOREIGN KEY ("museumId") REFERENCES "museum"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "service-item" ADD CONSTRAINT "FK_9cb14cc34ad0f22fab7c140db9d" FOREIGN KEY ("schoolId") REFERENCES "school"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "service-item" ADD CONSTRAINT "FK_6b7c3a19531fc1211eebb7addb4" FOREIGN KEY ("campId") REFERENCES "camp"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "service-item" ADD CONSTRAINT "FK_160d4359700c2b9875ed51c3719" FOREIGN KEY ("clinicId") REFERENCES "clinic"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "service-item" ADD CONSTRAINT "FK_e79f8cdca5ecbff74982bfcb650" FOREIGN KEY ("championshipId") REFERENCES "championship"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

}
