import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20260216164220 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "car" add column if not exists "customer_id" text null;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "car" drop column if exists "customer_id";`);
  }

}
