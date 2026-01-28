import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1714901802972 implements MigrationInterface {
    name = 'Migration1714901802972'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."clinic_clinic_type_enum" AS ENUM('jalal-abad', 'bishkek')`);
        await queryRunner.query(`CREATE TABLE "clinic" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "title" jsonb NOT NULL, "description" jsonb NOT NULL, "text" jsonb NOT NULL, "clinic_type" "public"."clinic_clinic_type_enum" NOT NULL, "images" text array NOT NULL, "banners" jsonb NOT NULL DEFAULT '{}', "videos" jsonb NOT NULL DEFAULT '{}', CONSTRAINT "PK_8e97c18debc9c7f7606e311d763" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "service-item" ADD "clinicId" integer`);
        await queryRunner.query(`ALTER TYPE "public"."trainer_role_type_enum" RENAME TO "trainer_role_type_enum_old"`);
        await queryRunner.query(`CREATE TYPE "public"."trainer_role_type_enum" AS ENUM('trainer', 'manager', 'coordinator', 'cto')`);
        await queryRunner.query(`ALTER TABLE "trainer" ALTER COLUMN "role_type" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "trainer" ALTER COLUMN "role_type" TYPE "public"."trainer_role_type_enum" USING "role_type"::"text"::"public"."trainer_role_type_enum"`);
        await queryRunner.query(`ALTER TABLE "trainer" ALTER COLUMN "role_type" SET DEFAULT 'trainer'`);
        await queryRunner.query(`DROP TYPE "public"."trainer_role_type_enum_old"`);
        await queryRunner.query(`CREATE INDEX "IDX_160d4359700c2b9875ed51c371" ON "service-item" ("clinicId") `);
        await queryRunner.query(`ALTER TABLE "service-item" ADD CONSTRAINT "FK_160d4359700c2b9875ed51c3719" FOREIGN KEY ("clinicId") REFERENCES "clinic"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "service-item" DROP CONSTRAINT "FK_160d4359700c2b9875ed51c3719"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_160d4359700c2b9875ed51c371"`);
        await queryRunner.query(`CREATE TYPE "public"."trainer_role_type_enum_old" AS ENUM('trainer', 'manager')`);
        await queryRunner.query(`ALTER TABLE "trainer" ALTER COLUMN "role_type" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "trainer" ALTER COLUMN "role_type" TYPE "public"."trainer_role_type_enum_old" USING "role_type"::"text"::"public"."trainer_role_type_enum_old"`);
        await queryRunner.query(`ALTER TABLE "trainer" ALTER COLUMN "role_type" SET DEFAULT 'trainer'`);
        await queryRunner.query(`DROP TYPE "public"."trainer_role_type_enum"`);
        await queryRunner.query(`ALTER TYPE "public"."trainer_role_type_enum_old" RENAME TO "trainer_role_type_enum"`);
        await queryRunner.query(`ALTER TABLE "service-item" DROP COLUMN "clinicId"`);
        await queryRunner.query(`DROP TABLE "clinic"`);
        await queryRunner.query(`DROP TYPE "public"."clinic_clinic_type_enum"`);
    }

}
