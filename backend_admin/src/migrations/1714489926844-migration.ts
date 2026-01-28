import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1714489926844 implements MigrationInterface {
  name = 'Migration1714489926844';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "experience-mainpage" ADD "videos" jsonb NOT NULL DEFAULT '{}'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "experience-mainpage" DROP COLUMN "videos"`,
    );
  }
}
