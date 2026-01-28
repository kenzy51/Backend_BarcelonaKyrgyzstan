import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1716882297454 implements MigrationInterface {
    name = 'Migration1716882297454'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."finreport_finreport_type_enum" AS ENUM('pdf')`);
        await queryRunner.query(`CREATE TYPE "public"."finreport_quarter_type_enum" AS ENUM('I', 'II', 'III', 'IV')`);
        await queryRunner.query(`CREATE TABLE "finreport" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "title" jsonb NOT NULL, "year" integer NOT NULL, "url" character varying NOT NULL, "finreport_type" "public"."finreport_finreport_type_enum" NOT NULL, "quarter_type" "public"."finreport_quarter_type_enum" NOT NULL, CONSTRAINT "PK_c6fc03340dbe0ba735866920079" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "finreport"`);
        await queryRunner.query(`DROP TYPE "public"."finreport_quarter_type_enum"`);
        await queryRunner.query(`DROP TYPE "public"."finreport_finreport_type_enum"`);
    }

}
