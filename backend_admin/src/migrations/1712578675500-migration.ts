import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1712578675500 implements MigrationInterface {
  name = 'Migration1712578675500';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "public"."camp_camp_type_enum" AS ENUM('jalal-abad', 'bishkek')`,
    );
    await queryRunner.query(
      `CREATE TABLE "camp" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "title" jsonb NOT NULL, "description" jsonb NOT NULL, "text" jsonb NOT NULL, "camp_type" "public"."camp_camp_type_enum" NOT NULL, "images" text array NOT NULL, "banner" character varying NOT NULL, "video" character varying NOT NULL, "preview_path" character varying, CONSTRAINT "PK_80bfb9f28fe9bdd60efd8866964" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(`ALTER TABLE "service-item" ADD "campId" integer`);
    await queryRunner.query(
      `CREATE INDEX "IDX_6b7c3a19531fc1211eebb7addb" ON "service-item" ("campId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "service-item" ADD CONSTRAINT "FK_6b7c3a19531fc1211eebb7addb4" FOREIGN KEY ("campId") REFERENCES "camp"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "service-item" DROP CONSTRAINT "FK_6b7c3a19531fc1211eebb7addb4"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_6b7c3a19531fc1211eebb7addb"`,
    );
    await queryRunner.query(`ALTER TABLE "service-item" DROP COLUMN "campId"`);
    await queryRunner.query(`DROP TABLE "camp"`);
    await queryRunner.query(`DROP TYPE "public"."camp_camp_type_enum"`);
  }
}
