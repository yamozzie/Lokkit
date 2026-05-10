import { MigrationInterface, QueryRunner } from "typeorm";

export class AddLastLoginAt1778435384542 implements MigrationInterface {
    name = 'AddLastLoginAt1778435384542'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" ADD "lastLoginAt" TIMESTAMP NOT NULL DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "vault_items" DROP COLUMN "type"`);
        await queryRunner.query(`DROP TYPE "public"."vault_items_type_enum"`);
        await queryRunner.query(`ALTER TABLE "vault_items" ADD "type" character varying NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "vault_items" DROP COLUMN "type"`);
        await queryRunner.query(`CREATE TYPE "public"."vault_items_type_enum" AS ENUM('login', 'note', 'card')`);
        await queryRunner.query(`ALTER TABLE "vault_items" ADD "type" "public"."vault_items_type_enum" NOT NULL`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "lastLoginAt"`);
    }

}
