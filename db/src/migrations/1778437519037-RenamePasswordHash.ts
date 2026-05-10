import { MigrationInterface, QueryRunner } from "typeorm";

export class RenamePasswordHash1778437519037 implements MigrationInterface {
    name = 'RenamePasswordHash1778437519037'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" RENAME COLUMN "passwordHash" TO "password_hash"`);
        await queryRunner.query(`ALTER TABLE "users" ALTER COLUMN "last_login_at" DROP DEFAULT`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" ALTER COLUMN "last_login_at" SET DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "users" RENAME COLUMN "password_hash" TO "passwordHash"`);
    }

}
