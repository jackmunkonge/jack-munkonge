import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "proposals_blocks_statement" CASCADE;
  DROP TABLE "proposals_blocks_context" CASCADE;
  DROP TABLE "proposals_blocks_approach_steps" CASCADE;
  DROP TABLE "proposals_blocks_approach" CASCADE;
  DROP TABLE "proposals_blocks_timeline_phases" CASCADE;
  DROP TABLE "proposals_blocks_timeline" CASCADE;
  DROP TABLE "proposals_blocks_investment_items" CASCADE;
  DROP TABLE "proposals_blocks_investment" CASCADE;
  DROP TABLE "proposals_blocks_selected_work" CASCADE;
  DROP TABLE "proposals_blocks_image" CASCADE;
  DROP TABLE "proposals_blocks_quote" CASCADE;
  DROP TABLE "proposals_rels" CASCADE;
  DROP TYPE "public"."enum_proposals_blocks_investment_currency";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_proposals_blocks_investment_currency" AS ENUM('GBP', 'USD', 'EUR');
  CREATE TABLE "proposals_blocks_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"sentence" varchar NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_context" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Context',
  	"heading" varchar NOT NULL,
  	"body" jsonb NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_approach_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar
  );
  
  CREATE TABLE "proposals_blocks_approach" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_timeline_phases" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"duration" varchar NOT NULL,
  	"description" varchar
  );
  
  CREATE TABLE "proposals_blocks_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_investment_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"description" varchar,
  	"amount" numeric NOT NULL
  );
  
  CREATE TABLE "proposals_blocks_investment" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"currency" "enum_proposals_blocks_investment_currency" DEFAULT 'GBP' NOT NULL,
  	"note" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_selected_work" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"media_id" integer NOT NULL,
  	"caption" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"quote" varchar NOT NULL,
  	"attribution" varchar NOT NULL,
  	"role" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"projects_id" integer
  );
  
  ALTER TABLE "proposals_blocks_statement" ADD CONSTRAINT "proposals_blocks_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_context" ADD CONSTRAINT "proposals_blocks_context_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_approach_steps" ADD CONSTRAINT "proposals_blocks_approach_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_approach"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_approach" ADD CONSTRAINT "proposals_blocks_approach_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_timeline_phases" ADD CONSTRAINT "proposals_blocks_timeline_phases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_timeline" ADD CONSTRAINT "proposals_blocks_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_investment_items" ADD CONSTRAINT "proposals_blocks_investment_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_investment"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_investment" ADD CONSTRAINT "proposals_blocks_investment_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_selected_work" ADD CONSTRAINT "proposals_blocks_selected_work_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_image" ADD CONSTRAINT "proposals_blocks_image_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "proposals_blocks_image" ADD CONSTRAINT "proposals_blocks_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_quote" ADD CONSTRAINT "proposals_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_rels" ADD CONSTRAINT "proposals_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_rels" ADD CONSTRAINT "proposals_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "proposals_blocks_statement_order_idx" ON "proposals_blocks_statement" USING btree ("_order");
  CREATE INDEX "proposals_blocks_statement_parent_id_idx" ON "proposals_blocks_statement" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_statement_path_idx" ON "proposals_blocks_statement" USING btree ("_path");
  CREATE INDEX "proposals_blocks_context_order_idx" ON "proposals_blocks_context" USING btree ("_order");
  CREATE INDEX "proposals_blocks_context_parent_id_idx" ON "proposals_blocks_context" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_context_path_idx" ON "proposals_blocks_context" USING btree ("_path");
  CREATE INDEX "proposals_blocks_approach_steps_order_idx" ON "proposals_blocks_approach_steps" USING btree ("_order");
  CREATE INDEX "proposals_blocks_approach_steps_parent_id_idx" ON "proposals_blocks_approach_steps" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_approach_order_idx" ON "proposals_blocks_approach" USING btree ("_order");
  CREATE INDEX "proposals_blocks_approach_parent_id_idx" ON "proposals_blocks_approach" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_approach_path_idx" ON "proposals_blocks_approach" USING btree ("_path");
  CREATE INDEX "proposals_blocks_timeline_phases_order_idx" ON "proposals_blocks_timeline_phases" USING btree ("_order");
  CREATE INDEX "proposals_blocks_timeline_phases_parent_id_idx" ON "proposals_blocks_timeline_phases" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_timeline_order_idx" ON "proposals_blocks_timeline" USING btree ("_order");
  CREATE INDEX "proposals_blocks_timeline_parent_id_idx" ON "proposals_blocks_timeline" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_timeline_path_idx" ON "proposals_blocks_timeline" USING btree ("_path");
  CREATE INDEX "proposals_blocks_investment_items_order_idx" ON "proposals_blocks_investment_items" USING btree ("_order");
  CREATE INDEX "proposals_blocks_investment_items_parent_id_idx" ON "proposals_blocks_investment_items" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_investment_order_idx" ON "proposals_blocks_investment" USING btree ("_order");
  CREATE INDEX "proposals_blocks_investment_parent_id_idx" ON "proposals_blocks_investment" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_investment_path_idx" ON "proposals_blocks_investment" USING btree ("_path");
  CREATE INDEX "proposals_blocks_selected_work_order_idx" ON "proposals_blocks_selected_work" USING btree ("_order");
  CREATE INDEX "proposals_blocks_selected_work_parent_id_idx" ON "proposals_blocks_selected_work" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_selected_work_path_idx" ON "proposals_blocks_selected_work" USING btree ("_path");
  CREATE INDEX "proposals_blocks_image_order_idx" ON "proposals_blocks_image" USING btree ("_order");
  CREATE INDEX "proposals_blocks_image_parent_id_idx" ON "proposals_blocks_image" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_image_path_idx" ON "proposals_blocks_image" USING btree ("_path");
  CREATE INDEX "proposals_blocks_image_media_idx" ON "proposals_blocks_image" USING btree ("media_id");
  CREATE INDEX "proposals_blocks_quote_order_idx" ON "proposals_blocks_quote" USING btree ("_order");
  CREATE INDEX "proposals_blocks_quote_parent_id_idx" ON "proposals_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_quote_path_idx" ON "proposals_blocks_quote" USING btree ("_path");
  CREATE INDEX "proposals_rels_order_idx" ON "proposals_rels" USING btree ("order");
  CREATE INDEX "proposals_rels_parent_idx" ON "proposals_rels" USING btree ("parent_id");
  CREATE INDEX "proposals_rels_path_idx" ON "proposals_rels" USING btree ("path");
  CREATE INDEX "proposals_rels_projects_id_idx" ON "proposals_rels" USING btree ("projects_id");`)
}
