import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1714036130919 implements MigrationInterface {
  name = 'Migration1714036130919';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "social-network" DROP CONSTRAINT "UQ_61257024ca82fc92dbc565322a9"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "social-network" ADD CONSTRAINT "UQ_61257024ca82fc92dbc565322a9" UNIQUE ("title")`,
    );
  }
}
