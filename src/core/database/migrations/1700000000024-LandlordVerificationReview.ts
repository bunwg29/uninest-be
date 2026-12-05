import { MigrationInterface, QueryRunner } from 'typeorm';

export class LandlordVerificationReview1700000000024 implements MigrationInterface {
  name = 'LandlordVerificationReview1700000000024';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "users" ADD COLUMN "verification_submission_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" ADD COLUMN "verification_status" varchar(20)`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" ADD COLUMN "verification_name" varchar(150)`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" ADD COLUMN "verification_image_key" varchar(255)`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" ADD COLUMN "verification_submitted_at" timestamptz`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" ADD COLUMN "verification_reviewed_at" timestamptz`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" ADD COLUMN "verification_review_reason" varchar(500)`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" ADD CONSTRAINT "uq_users_verification_submission" UNIQUE ("verification_submission_id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" ADD CONSTRAINT "chk_users_verification_status" CHECK ("verification_status" IN ('pending_review', 'rejected') OR "verification_status" IS NULL)`,
    );
    await queryRunner.query(
      `CREATE INDEX "idx_users_verification_status" ON "users" ("verification_status") WHERE "verification_status" = 'pending_review'`,
    );
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "idx_users_verification_status"`);
    await queryRunner.query(
      `ALTER TABLE "users" DROP CONSTRAINT "chk_users_verification_status"`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" DROP CONSTRAINT "uq_users_verification_submission"`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" DROP COLUMN "verification_review_reason"`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" DROP COLUMN "verification_reviewed_at"`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" DROP COLUMN "verification_submitted_at"`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" DROP COLUMN "verification_image_key"`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" DROP COLUMN "verification_name"`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" DROP COLUMN "verification_status"`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" DROP COLUMN "verification_submission_id"`,
    );
  }
}
