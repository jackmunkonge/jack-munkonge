import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_proposals_blocks_investment_currency" AS ENUM('GBP', 'USD', 'EUR');
  CREATE TYPE "public"."enum_proposals_status" AS ENUM('draft', 'live', 'archived');
  CREATE TYPE "public"."enum_contact_messages_delivery_status" AS ENUM('pending', 'sent', 'failed');
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"caption" varchar,
  	"prefix" varchar DEFAULT '',
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumb_url" varchar,
  	"sizes_thumb_width" numeric,
  	"sizes_thumb_height" numeric,
  	"sizes_thumb_mime_type" varchar,
  	"sizes_thumb_filesize" numeric,
  	"sizes_thumb_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_hero_url" varchar,
  	"sizes_hero_width" numeric,
  	"sizes_hero_height" numeric,
  	"sizes_hero_mime_type" varchar,
  	"sizes_hero_filesize" numeric,
  	"sizes_hero_filename" varchar
  );
  
  CREATE TABLE "clients" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"logo_id" integer,
  	"url" varchar,
  	"sector" varchar,
  	"featured" boolean DEFAULT false,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "projects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"client_id" integer,
  	"year" numeric,
  	"role" varchar,
  	"summary" varchar,
  	"cover_id" integer,
  	"external_url" varchar,
  	"featured" boolean DEFAULT false,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "projects_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "projects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "proposals_blocks_cover" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"client_name" varchar,
  	"date" timestamp(3) with time zone,
  	"block_name" varchar
  );
  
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
  
  CREATE TABLE "proposals_blocks_next_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "proposals_blocks_next_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"email" varchar,
  	"calendar_url" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"client_name" varchar NOT NULL,
  	"password_hash" varchar,
  	"status" "enum_proposals_status" DEFAULT 'draft' NOT NULL,
  	"expires_at" timestamp(3) with time zone,
  	"prepared_for" varchar,
  	"date" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "proposals_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"projects_id" integer
  );
  
  CREATE TABLE "contact_messages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"message" varchar NOT NULL,
  	"delivery_status" "enum_contact_messages_delivery_status" DEFAULT 'pending' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"tagline" varchar,
  	"bio" varchar,
  	"email" varchar DEFAULT 'contact@jackmunkonge.com' NOT NULL,
  	"linkedin_url" varchar,
  	"github_url" varchar,
  	"default_og_image_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "homepage" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_statement" jsonb,
  	"intro" varchar,
  	"clients_heading" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "homepage_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"projects_id" integer,
  	"clients_id" integer
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "media_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "clients_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "projects_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "proposals_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "contact_messages_id" integer;
  ALTER TABLE "clients" ADD CONSTRAINT "clients_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_client_id_clients_id_fk" FOREIGN KEY ("client_id") REFERENCES "public"."clients"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_texts" ADD CONSTRAINT "projects_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_cover" ADD CONSTRAINT "proposals_blocks_cover_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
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
  ALTER TABLE "proposals_blocks_next_steps_steps" ADD CONSTRAINT "proposals_blocks_next_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_next_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_next_steps" ADD CONSTRAINT "proposals_blocks_next_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_rels" ADD CONSTRAINT "proposals_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_rels" ADD CONSTRAINT "proposals_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_default_og_image_id_media_id_fk" FOREIGN KEY ("default_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_rels" ADD CONSTRAINT "homepage_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_rels" ADD CONSTRAINT "homepage_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_rels" ADD CONSTRAINT "homepage_rels_clients_fk" FOREIGN KEY ("clients_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumb_sizes_thumb_filename_idx" ON "media" USING btree ("sizes_thumb_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_hero_sizes_hero_filename_idx" ON "media" USING btree ("sizes_hero_filename");
  CREATE INDEX "clients_logo_idx" ON "clients" USING btree ("logo_id");
  CREATE INDEX "clients_updated_at_idx" ON "clients" USING btree ("updated_at");
  CREATE INDEX "clients_created_at_idx" ON "clients" USING btree ("created_at");
  CREATE UNIQUE INDEX "projects_slug_idx" ON "projects" USING btree ("slug");
  CREATE INDEX "projects_client_idx" ON "projects" USING btree ("client_id");
  CREATE INDEX "projects_cover_idx" ON "projects" USING btree ("cover_id");
  CREATE INDEX "projects_updated_at_idx" ON "projects" USING btree ("updated_at");
  CREATE INDEX "projects_created_at_idx" ON "projects" USING btree ("created_at");
  CREATE INDEX "projects_texts_order_parent" ON "projects_texts" USING btree ("order","parent_id");
  CREATE INDEX "projects_rels_order_idx" ON "projects_rels" USING btree ("order");
  CREATE INDEX "projects_rels_parent_idx" ON "projects_rels" USING btree ("parent_id");
  CREATE INDEX "projects_rels_path_idx" ON "projects_rels" USING btree ("path");
  CREATE INDEX "projects_rels_media_id_idx" ON "projects_rels" USING btree ("media_id");
  CREATE INDEX "proposals_blocks_cover_order_idx" ON "proposals_blocks_cover" USING btree ("_order");
  CREATE INDEX "proposals_blocks_cover_parent_id_idx" ON "proposals_blocks_cover" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_cover_path_idx" ON "proposals_blocks_cover" USING btree ("_path");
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
  CREATE INDEX "proposals_blocks_next_steps_steps_order_idx" ON "proposals_blocks_next_steps_steps" USING btree ("_order");
  CREATE INDEX "proposals_blocks_next_steps_steps_parent_id_idx" ON "proposals_blocks_next_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_next_steps_order_idx" ON "proposals_blocks_next_steps" USING btree ("_order");
  CREATE INDEX "proposals_blocks_next_steps_parent_id_idx" ON "proposals_blocks_next_steps" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_next_steps_path_idx" ON "proposals_blocks_next_steps" USING btree ("_path");
  CREATE UNIQUE INDEX "proposals_slug_idx" ON "proposals" USING btree ("slug");
  CREATE INDEX "proposals_updated_at_idx" ON "proposals" USING btree ("updated_at");
  CREATE INDEX "proposals_created_at_idx" ON "proposals" USING btree ("created_at");
  CREATE INDEX "proposals_rels_order_idx" ON "proposals_rels" USING btree ("order");
  CREATE INDEX "proposals_rels_parent_idx" ON "proposals_rels" USING btree ("parent_id");
  CREATE INDEX "proposals_rels_path_idx" ON "proposals_rels" USING btree ("path");
  CREATE INDEX "proposals_rels_projects_id_idx" ON "proposals_rels" USING btree ("projects_id");
  CREATE INDEX "contact_messages_updated_at_idx" ON "contact_messages" USING btree ("updated_at");
  CREATE INDEX "contact_messages_created_at_idx" ON "contact_messages" USING btree ("created_at");
  CREATE INDEX "site_settings_default_og_image_idx" ON "site_settings" USING btree ("default_og_image_id");
  CREATE INDEX "homepage_rels_order_idx" ON "homepage_rels" USING btree ("order");
  CREATE INDEX "homepage_rels_parent_idx" ON "homepage_rels" USING btree ("parent_id");
  CREATE INDEX "homepage_rels_path_idx" ON "homepage_rels" USING btree ("path");
  CREATE INDEX "homepage_rels_projects_id_idx" ON "homepage_rels" USING btree ("projects_id");
  CREATE INDEX "homepage_rels_clients_id_idx" ON "homepage_rels" USING btree ("clients_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_clients_fk" FOREIGN KEY ("clients_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_proposals_fk" FOREIGN KEY ("proposals_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_contact_messages_fk" FOREIGN KEY ("contact_messages_id") REFERENCES "public"."contact_messages"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_clients_id_idx" ON "payload_locked_documents_rels" USING btree ("clients_id");
  CREATE INDEX "payload_locked_documents_rels_projects_id_idx" ON "payload_locked_documents_rels" USING btree ("projects_id");
  CREATE INDEX "payload_locked_documents_rels_proposals_id_idx" ON "payload_locked_documents_rels" USING btree ("proposals_id");
  CREATE INDEX "payload_locked_documents_rels_contact_messages_id_idx" ON "payload_locked_documents_rels" USING btree ("contact_messages_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "media" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "clients" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_cover" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_statement" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_context" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_approach_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_approach" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_timeline_phases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_timeline" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_investment_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_investment" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_selected_work" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_next_steps_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_next_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contact_messages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "media" CASCADE;
  DROP TABLE "clients" CASCADE;
  DROP TABLE "projects" CASCADE;
  DROP TABLE "projects_texts" CASCADE;
  DROP TABLE "projects_rels" CASCADE;
  DROP TABLE "proposals_blocks_cover" CASCADE;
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
  DROP TABLE "proposals_blocks_next_steps_steps" CASCADE;
  DROP TABLE "proposals_blocks_next_steps" CASCADE;
  DROP TABLE "proposals" CASCADE;
  DROP TABLE "proposals_rels" CASCADE;
  DROP TABLE "contact_messages" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "homepage" CASCADE;
  DROP TABLE "homepage_rels" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_media_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_clients_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_projects_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_proposals_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_contact_messages_fk";
  
  DROP INDEX "payload_locked_documents_rels_media_id_idx";
  DROP INDEX "payload_locked_documents_rels_clients_id_idx";
  DROP INDEX "payload_locked_documents_rels_projects_id_idx";
  DROP INDEX "payload_locked_documents_rels_proposals_id_idx";
  DROP INDEX "payload_locked_documents_rels_contact_messages_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "media_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "clients_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "projects_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "proposals_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "contact_messages_id";
  DROP TYPE "public"."enum_proposals_blocks_investment_currency";
  DROP TYPE "public"."enum_proposals_status";
  DROP TYPE "public"."enum_contact_messages_delivery_status";`)
}
