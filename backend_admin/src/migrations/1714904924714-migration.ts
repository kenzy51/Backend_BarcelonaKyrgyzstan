import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1714904924714 implements MigrationInterface {
    name = 'Migration1714904924714'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."championship_championship_type_enum" AS ENUM('jalal-abad', 'bishkek')`);
        await queryRunner.query(`CREATE TABLE "championship" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "title" jsonb NOT NULL, "description" jsonb NOT NULL, "text" jsonb NOT NULL, "championship_type" "public"."championship_championship_type_enum" NOT NULL, "images" text array NOT NULL, "banners" jsonb NOT NULL DEFAULT '[]', "videos" jsonb NOT NULL DEFAULT '{}', CONSTRAINT "PK_56bdaa561586755c210dadc67c5" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "championship"`);
        await queryRunner.query(`DROP TYPE "public"."championship_championship_type_enum"`);
    }

}
