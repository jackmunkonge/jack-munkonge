import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "proposals_blocks_objections_objections" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"quote" varchar NOT NULL,
  	"answer" varchar NOT NULL
  );
  
  CREATE TABLE "proposals_blocks_objections_checks" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "proposals_blocks_objections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar NOT NULL,
  	"checks_label" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "proposals_blocks_objections_objections" ADD CONSTRAINT "proposals_blocks_objections_objections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_objections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_objections_checks" ADD CONSTRAINT "proposals_blocks_objections_checks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_objections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_objections" ADD CONSTRAINT "proposals_blocks_objections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "proposals_blocks_objections_objections_order_idx" ON "proposals_blocks_objections_objections" USING btree ("_order");
  CREATE INDEX "proposals_blocks_objections_objections_parent_id_idx" ON "proposals_blocks_objections_objections" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_objections_checks_order_idx" ON "proposals_blocks_objections_checks" USING btree ("_order");
  CREATE INDEX "proposals_blocks_objections_checks_parent_id_idx" ON "proposals_blocks_objections_checks" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_objections_order_idx" ON "proposals_blocks_objections" USING btree ("_order");
  CREATE INDEX "proposals_blocks_objections_parent_id_idx" ON "proposals_blocks_objections" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_objections_path_idx" ON "proposals_blocks_objections" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "proposals_blocks_objections_objections" CASCADE;
  DROP TABLE "proposals_blocks_objections_checks" CASCADE;
  DROP TABLE "proposals_blocks_objections" CASCADE;`)
}
