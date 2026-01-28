import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1712531584779 implements MigrationInterface {
  name = 'Migration1712531584779';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "service-item" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "title" jsonb NOT NULL, "description" jsonb NOT NULL, "text" jsonb NOT NULL, "banner" character varying NOT NULL, "cafeId" integer, "hotelId" integer, "mallId" integer, "museumId" integer, "schoolId" integer, CONSTRAINT "PK_3e0fb906e46a9ea0bf136786cfc" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_8073397cc6f83039370b5bc802" ON "service-item" ("cafeId") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_8c7d155954b686a40886739f6a" ON "service-item" ("hotelId") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_a4802f7835839e27a6fb0cdb1e" ON "service-item" ("mallId") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_041ca5c8a4661cf80d0b68a185" ON "service-item" ("museumId") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_9cb14cc34ad0f22fab7c140db9" ON "service-item" ("schoolId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "service-item" ADD CONSTRAINT "FK_8073397cc6f83039370b5bc802a" FOREIGN KEY ("cafeId") REFERENCES "cafe"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "service-item" ADD CONSTRAINT "FK_8c7d155954b686a40886739f6a7" FOREIGN KEY ("hotelId") REFERENCES "hotel"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "service-item" ADD CONSTRAINT "FK_a4802f7835839e27a6fb0cdb1ee" FOREIGN KEY ("mallId") REFERENCES "mall"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "service-item" ADD CONSTRAINT "FK_041ca5c8a4661cf80d0b68a1853" FOREIGN KEY ("museumId") REFERENCES "museum"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "service-item" ADD CONSTRAINT "FK_9cb14cc34ad0f22fab7c140db9d" FOREIGN KEY ("schoolId") REFERENCES "school"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "service-item" DROP CONSTRAINT "FK_9cb14cc34ad0f22fab7c140db9d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "service-item" DROP CONSTRAINT "FK_041ca5c8a4661cf80d0b68a1853"`,
    );
    await queryRunner.query(
      `ALTER TABLE "service-item" DROP CONSTRAINT "FK_a4802f7835839e27a6fb0cdb1ee"`,
    );
    await queryRunner.query(
      `ALTER TABLE "service-item" DROP CONSTRAINT "FK_8c7d155954b686a40886739f6a7"`,
    );
    await queryRunner.query(
      `ALTER TABLE "service-item" DROP CONSTRAINT "FK_8073397cc6f83039370b5bc802a"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_9cb14cc34ad0f22fab7c140db9"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_041ca5c8a4661cf80d0b68a185"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_a4802f7835839e27a6fb0cdb1e"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_8c7d155954b686a40886739f6a"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_8073397cc6f83039370b5bc802"`,
    );
    await queryRunner.query(`DROP TABLE "service-item"`);
  }
}
