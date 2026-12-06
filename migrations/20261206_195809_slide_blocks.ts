import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "proposals_blocks_cover_split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"subtitle" varchar,
  	"client_name" varchar,
  	"date" timestamp(3) with time zone,
  	"logo_id" integer,
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_cover_centred" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"subtitle" varchar,
  	"client_name" varchar,
  	"date" timestamp(3) with time zone,
  	"logo_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_summary_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "proposals_blocks_summary_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_summary_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "proposals_blocks_summary_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_problem_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "proposals_blocks_problem" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"quote" varchar NOT NULL,
  	"attribution" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_stats_row_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"figure" varchar NOT NULL,
  	"label" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "proposals_blocks_stats_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"takeaway" varchar,
  	"sources" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_stats_split_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"figure" varchar NOT NULL,
  	"label" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "proposals_blocks_stats_split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"takeaway" varchar,
  	"sources" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_stats_sum_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"figure" varchar NOT NULL,
  	"label" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "proposals_blocks_stats_sum" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"lead" varchar,
  	"lead_note" varchar,
  	"takeaway" varchar,
  	"sources" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_comparison_panels_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"topic" varchar NOT NULL,
  	"before" varchar NOT NULL,
  	"after" varchar NOT NULL
  );
  
  CREATE TABLE "proposals_blocks_comparison_panels_excluded" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "proposals_blocks_comparison_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"lead" varchar NOT NULL,
  	"before_label" varchar DEFAULT 'Before',
  	"after_label" varchar DEFAULT 'After',
  	"excluded_label" varchar DEFAULT 'Not in v1',
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_comparison_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"topic" varchar NOT NULL,
  	"before" varchar NOT NULL,
  	"after" varchar NOT NULL
  );
  
  CREATE TABLE "proposals_blocks_comparison_table_excluded" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "proposals_blocks_comparison_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"lead" varchar NOT NULL,
  	"before_label" varchar DEFAULT 'Before',
  	"after_label" varchar DEFAULT 'After',
  	"excluded_label" varchar DEFAULT 'Not in v1',
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_gallery_feature_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "proposals_blocks_gallery_feature" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"note" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_gallery_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "proposals_blocks_gallery_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"note" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_offer_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "proposals_blocks_offer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Paid trial' NOT NULL,
  	"heading" varchar NOT NULL,
  	"text" varchar,
  	"price" varchar NOT NULL,
  	"includes" varchar,
  	"credit" varchar,
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_scope_included" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "proposals_blocks_scope_safeguards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "proposals_blocks_scope" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Scope and timeline',
  	"heading" varchar NOT NULL,
  	"note" varchar,
  	"included_label" varchar DEFAULT 'Included',
  	"safeguards_label" varchar DEFAULT 'How this is structured',
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_timeline_gantt_phases" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"duration" varchar NOT NULL,
  	"start_week" numeric,
  	"weeks" numeric NOT NULL
  );
  
  CREATE TABLE "proposals_blocks_timeline_gantt_notes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "proposals_blocks_timeline_gantt" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_timeline_bands_phases" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"duration" varchar NOT NULL,
  	"start_week" numeric,
  	"weeks" numeric NOT NULL
  );
  
  CREATE TABLE "proposals_blocks_timeline_bands_notes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "proposals_blocks_timeline_bands" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_pricing_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"price" varchar NOT NULL,
  	"description" varchar,
  	"featured" boolean
  );
  
  CREATE TABLE "proposals_blocks_pricing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"payment_heading" varchar DEFAULT 'How you pay',
  	"payment_note" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_credentials_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "proposals_blocks_credentials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Why me',
  	"heading" varchar NOT NULL,
  	"text" varchar,
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL
  );
  
  CREATE TABLE "proposals_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Questions',
  	"heading" varchar NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "proposals_blocks_highlights_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"figure" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "proposals_blocks_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"headline" varchar NOT NULL,
  	"block_name" varchar
  );
  
  ALTER TABLE "proposals_blocks_cover" ADD COLUMN "subtitle" varchar;
  ALTER TABLE "proposals_blocks_cover" ADD COLUMN "logo_id" integer;
  ALTER TABLE "proposals_blocks_next_steps" ADD COLUMN "message" varchar;
  ALTER TABLE "proposals_blocks_cover_split" ADD CONSTRAINT "proposals_blocks_cover_split_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "proposals_blocks_cover_split" ADD CONSTRAINT "proposals_blocks_cover_split_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "proposals_blocks_cover_split" ADD CONSTRAINT "proposals_blocks_cover_split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_cover_centred" ADD CONSTRAINT "proposals_blocks_cover_centred_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "proposals_blocks_cover_centred" ADD CONSTRAINT "proposals_blocks_cover_centred_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_summary_list_items" ADD CONSTRAINT "proposals_blocks_summary_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_summary_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_summary_list" ADD CONSTRAINT "proposals_blocks_summary_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_summary_columns_items" ADD CONSTRAINT "proposals_blocks_summary_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_summary_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_summary_columns" ADD CONSTRAINT "proposals_blocks_summary_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_problem_points" ADD CONSTRAINT "proposals_blocks_problem_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_problem"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_problem" ADD CONSTRAINT "proposals_blocks_problem_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_stats_row_stats" ADD CONSTRAINT "proposals_blocks_stats_row_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_stats_row"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_stats_row" ADD CONSTRAINT "proposals_blocks_stats_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_stats_split_stats" ADD CONSTRAINT "proposals_blocks_stats_split_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_stats_split"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_stats_split" ADD CONSTRAINT "proposals_blocks_stats_split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_stats_sum_stats" ADD CONSTRAINT "proposals_blocks_stats_sum_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_stats_sum"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_stats_sum" ADD CONSTRAINT "proposals_blocks_stats_sum_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_comparison_panels_rows" ADD CONSTRAINT "proposals_blocks_comparison_panels_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_comparison_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_comparison_panels_excluded" ADD CONSTRAINT "proposals_blocks_comparison_panels_excluded_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_comparison_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_comparison_panels" ADD CONSTRAINT "proposals_blocks_comparison_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_comparison_table_rows" ADD CONSTRAINT "proposals_blocks_comparison_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_comparison_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_comparison_table_excluded" ADD CONSTRAINT "proposals_blocks_comparison_table_excluded_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_comparison_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_comparison_table" ADD CONSTRAINT "proposals_blocks_comparison_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_gallery_feature_items" ADD CONSTRAINT "proposals_blocks_gallery_feature_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "proposals_blocks_gallery_feature_items" ADD CONSTRAINT "proposals_blocks_gallery_feature_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_gallery_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_gallery_feature" ADD CONSTRAINT "proposals_blocks_gallery_feature_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_gallery_grid_items" ADD CONSTRAINT "proposals_blocks_gallery_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "proposals_blocks_gallery_grid_items" ADD CONSTRAINT "proposals_blocks_gallery_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_gallery_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_gallery_grid" ADD CONSTRAINT "proposals_blocks_gallery_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_offer_facts" ADD CONSTRAINT "proposals_blocks_offer_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_offer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_offer" ADD CONSTRAINT "proposals_blocks_offer_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "proposals_blocks_offer" ADD CONSTRAINT "proposals_blocks_offer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_scope_included" ADD CONSTRAINT "proposals_blocks_scope_included_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_scope"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_scope_safeguards" ADD CONSTRAINT "proposals_blocks_scope_safeguards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_scope"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_scope" ADD CONSTRAINT "proposals_blocks_scope_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_timeline_gantt_phases" ADD CONSTRAINT "proposals_blocks_timeline_gantt_phases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_timeline_gantt"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_timeline_gantt_notes" ADD CONSTRAINT "proposals_blocks_timeline_gantt_notes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_timeline_gantt"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_timeline_gantt" ADD CONSTRAINT "proposals_blocks_timeline_gantt_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_timeline_bands_phases" ADD CONSTRAINT "proposals_blocks_timeline_bands_phases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_timeline_bands"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_timeline_bands_notes" ADD CONSTRAINT "proposals_blocks_timeline_bands_notes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_timeline_bands"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_timeline_bands" ADD CONSTRAINT "proposals_blocks_timeline_bands_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_pricing_options" ADD CONSTRAINT "proposals_blocks_pricing_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_pricing" ADD CONSTRAINT "proposals_blocks_pricing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_credentials_points" ADD CONSTRAINT "proposals_blocks_credentials_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_credentials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_credentials" ADD CONSTRAINT "proposals_blocks_credentials_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "proposals_blocks_credentials" ADD CONSTRAINT "proposals_blocks_credentials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_faq_items" ADD CONSTRAINT "proposals_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_faq" ADD CONSTRAINT "proposals_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_highlights_cards" ADD CONSTRAINT "proposals_blocks_highlights_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_highlights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_highlights" ADD CONSTRAINT "proposals_blocks_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "proposals_blocks_cover_split_order_idx" ON "proposals_blocks_cover_split" USING btree ("_order");
  CREATE INDEX "proposals_blocks_cover_split_parent_id_idx" ON "proposals_blocks_cover_split" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_cover_split_path_idx" ON "proposals_blocks_cover_split" USING btree ("_path");
  CREATE INDEX "proposals_blocks_cover_split_logo_idx" ON "proposals_blocks_cover_split" USING btree ("logo_id");
  CREATE INDEX "proposals_blocks_cover_split_image_idx" ON "proposals_blocks_cover_split" USING btree ("image_id");
  CREATE INDEX "proposals_blocks_cover_centred_order_idx" ON "proposals_blocks_cover_centred" USING btree ("_order");
  CREATE INDEX "proposals_blocks_cover_centred_parent_id_idx" ON "proposals_blocks_cover_centred" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_cover_centred_path_idx" ON "proposals_blocks_cover_centred" USING btree ("_path");
  CREATE INDEX "proposals_blocks_cover_centred_logo_idx" ON "proposals_blocks_cover_centred" USING btree ("logo_id");
  CREATE INDEX "proposals_blocks_summary_list_items_order_idx" ON "proposals_blocks_summary_list_items" USING btree ("_order");
  CREATE INDEX "proposals_blocks_summary_list_items_parent_id_idx" ON "proposals_blocks_summary_list_items" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_summary_list_order_idx" ON "proposals_blocks_summary_list" USING btree ("_order");
  CREATE INDEX "proposals_blocks_summary_list_parent_id_idx" ON "proposals_blocks_summary_list" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_summary_list_path_idx" ON "proposals_blocks_summary_list" USING btree ("_path");
  CREATE INDEX "proposals_blocks_summary_columns_items_order_idx" ON "proposals_blocks_summary_columns_items" USING btree ("_order");
  CREATE INDEX "proposals_blocks_summary_columns_items_parent_id_idx" ON "proposals_blocks_summary_columns_items" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_summary_columns_order_idx" ON "proposals_blocks_summary_columns" USING btree ("_order");
  CREATE INDEX "proposals_blocks_summary_columns_parent_id_idx" ON "proposals_blocks_summary_columns" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_summary_columns_path_idx" ON "proposals_blocks_summary_columns" USING btree ("_path");
  CREATE INDEX "proposals_blocks_problem_points_order_idx" ON "proposals_blocks_problem_points" USING btree ("_order");
  CREATE INDEX "proposals_blocks_problem_points_parent_id_idx" ON "proposals_blocks_problem_points" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_problem_order_idx" ON "proposals_blocks_problem" USING btree ("_order");
  CREATE INDEX "proposals_blocks_problem_parent_id_idx" ON "proposals_blocks_problem" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_problem_path_idx" ON "proposals_blocks_problem" USING btree ("_path");
  CREATE INDEX "proposals_blocks_stats_row_stats_order_idx" ON "proposals_blocks_stats_row_stats" USING btree ("_order");
  CREATE INDEX "proposals_blocks_stats_row_stats_parent_id_idx" ON "proposals_blocks_stats_row_stats" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_stats_row_order_idx" ON "proposals_blocks_stats_row" USING btree ("_order");
  CREATE INDEX "proposals_blocks_stats_row_parent_id_idx" ON "proposals_blocks_stats_row" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_stats_row_path_idx" ON "proposals_blocks_stats_row" USING btree ("_path");
  CREATE INDEX "proposals_blocks_stats_split_stats_order_idx" ON "proposals_blocks_stats_split_stats" USING btree ("_order");
  CREATE INDEX "proposals_blocks_stats_split_stats_parent_id_idx" ON "proposals_blocks_stats_split_stats" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_stats_split_order_idx" ON "proposals_blocks_stats_split" USING btree ("_order");
  CREATE INDEX "proposals_blocks_stats_split_parent_id_idx" ON "proposals_blocks_stats_split" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_stats_split_path_idx" ON "proposals_blocks_stats_split" USING btree ("_path");
  CREATE INDEX "proposals_blocks_stats_sum_stats_order_idx" ON "proposals_blocks_stats_sum_stats" USING btree ("_order");
  CREATE INDEX "proposals_blocks_stats_sum_stats_parent_id_idx" ON "proposals_blocks_stats_sum_stats" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_stats_sum_order_idx" ON "proposals_blocks_stats_sum" USING btree ("_order");
  CREATE INDEX "proposals_blocks_stats_sum_parent_id_idx" ON "proposals_blocks_stats_sum" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_stats_sum_path_idx" ON "proposals_blocks_stats_sum" USING btree ("_path");
  CREATE INDEX "proposals_blocks_comparison_panels_rows_order_idx" ON "proposals_blocks_comparison_panels_rows" USING btree ("_order");
  CREATE INDEX "proposals_blocks_comparison_panels_rows_parent_id_idx" ON "proposals_blocks_comparison_panels_rows" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_comparison_panels_excluded_order_idx" ON "proposals_blocks_comparison_panels_excluded" USING btree ("_order");
  CREATE INDEX "proposals_blocks_comparison_panels_excluded_parent_id_idx" ON "proposals_blocks_comparison_panels_excluded" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_comparison_panels_order_idx" ON "proposals_blocks_comparison_panels" USING btree ("_order");
  CREATE INDEX "proposals_blocks_comparison_panels_parent_id_idx" ON "proposals_blocks_comparison_panels" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_comparison_panels_path_idx" ON "proposals_blocks_comparison_panels" USING btree ("_path");
  CREATE INDEX "proposals_blocks_comparison_table_rows_order_idx" ON "proposals_blocks_comparison_table_rows" USING btree ("_order");
  CREATE INDEX "proposals_blocks_comparison_table_rows_parent_id_idx" ON "proposals_blocks_comparison_table_rows" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_comparison_table_excluded_order_idx" ON "proposals_blocks_comparison_table_excluded" USING btree ("_order");
  CREATE INDEX "proposals_blocks_comparison_table_excluded_parent_id_idx" ON "proposals_blocks_comparison_table_excluded" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_comparison_table_order_idx" ON "proposals_blocks_comparison_table" USING btree ("_order");
  CREATE INDEX "proposals_blocks_comparison_table_parent_id_idx" ON "proposals_blocks_comparison_table" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_comparison_table_path_idx" ON "proposals_blocks_comparison_table" USING btree ("_path");
  CREATE INDEX "proposals_blocks_gallery_feature_items_order_idx" ON "proposals_blocks_gallery_feature_items" USING btree ("_order");
  CREATE INDEX "proposals_blocks_gallery_feature_items_parent_id_idx" ON "proposals_blocks_gallery_feature_items" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_gallery_feature_items_image_idx" ON "proposals_blocks_gallery_feature_items" USING btree ("image_id");
  CREATE INDEX "proposals_blocks_gallery_feature_order_idx" ON "proposals_blocks_gallery_feature" USING btree ("_order");
  CREATE INDEX "proposals_blocks_gallery_feature_parent_id_idx" ON "proposals_blocks_gallery_feature" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_gallery_feature_path_idx" ON "proposals_blocks_gallery_feature" USING btree ("_path");
  CREATE INDEX "proposals_blocks_gallery_grid_items_order_idx" ON "proposals_blocks_gallery_grid_items" USING btree ("_order");
  CREATE INDEX "proposals_blocks_gallery_grid_items_parent_id_idx" ON "proposals_blocks_gallery_grid_items" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_gallery_grid_items_image_idx" ON "proposals_blocks_gallery_grid_items" USING btree ("image_id");
  CREATE INDEX "proposals_blocks_gallery_grid_order_idx" ON "proposals_blocks_gallery_grid" USING btree ("_order");
  CREATE INDEX "proposals_blocks_gallery_grid_parent_id_idx" ON "proposals_blocks_gallery_grid" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_gallery_grid_path_idx" ON "proposals_blocks_gallery_grid" USING btree ("_path");
  CREATE INDEX "proposals_blocks_offer_facts_order_idx" ON "proposals_blocks_offer_facts" USING btree ("_order");
  CREATE INDEX "proposals_blocks_offer_facts_parent_id_idx" ON "proposals_blocks_offer_facts" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_offer_order_idx" ON "proposals_blocks_offer" USING btree ("_order");
  CREATE INDEX "proposals_blocks_offer_parent_id_idx" ON "proposals_blocks_offer" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_offer_path_idx" ON "proposals_blocks_offer" USING btree ("_path");
  CREATE INDEX "proposals_blocks_offer_image_idx" ON "proposals_blocks_offer" USING btree ("image_id");
  CREATE INDEX "proposals_blocks_scope_included_order_idx" ON "proposals_blocks_scope_included" USING btree ("_order");
  CREATE INDEX "proposals_blocks_scope_included_parent_id_idx" ON "proposals_blocks_scope_included" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_scope_safeguards_order_idx" ON "proposals_blocks_scope_safeguards" USING btree ("_order");
  CREATE INDEX "proposals_blocks_scope_safeguards_parent_id_idx" ON "proposals_blocks_scope_safeguards" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_scope_order_idx" ON "proposals_blocks_scope" USING btree ("_order");
  CREATE INDEX "proposals_blocks_scope_parent_id_idx" ON "proposals_blocks_scope" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_scope_path_idx" ON "proposals_blocks_scope" USING btree ("_path");
  CREATE INDEX "proposals_blocks_timeline_gantt_phases_order_idx" ON "proposals_blocks_timeline_gantt_phases" USING btree ("_order");
  CREATE INDEX "proposals_blocks_timeline_gantt_phases_parent_id_idx" ON "proposals_blocks_timeline_gantt_phases" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_timeline_gantt_notes_order_idx" ON "proposals_blocks_timeline_gantt_notes" USING btree ("_order");
  CREATE INDEX "proposals_blocks_timeline_gantt_notes_parent_id_idx" ON "proposals_blocks_timeline_gantt_notes" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_timeline_gantt_order_idx" ON "proposals_blocks_timeline_gantt" USING btree ("_order");
  CREATE INDEX "proposals_blocks_timeline_gantt_parent_id_idx" ON "proposals_blocks_timeline_gantt" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_timeline_gantt_path_idx" ON "proposals_blocks_timeline_gantt" USING btree ("_path");
  CREATE INDEX "proposals_blocks_timeline_bands_phases_order_idx" ON "proposals_blocks_timeline_bands_phases" USING btree ("_order");
  CREATE INDEX "proposals_blocks_timeline_bands_phases_parent_id_idx" ON "proposals_blocks_timeline_bands_phases" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_timeline_bands_notes_order_idx" ON "proposals_blocks_timeline_bands_notes" USING btree ("_order");
  CREATE INDEX "proposals_blocks_timeline_bands_notes_parent_id_idx" ON "proposals_blocks_timeline_bands_notes" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_timeline_bands_order_idx" ON "proposals_blocks_timeline_bands" USING btree ("_order");
  CREATE INDEX "proposals_blocks_timeline_bands_parent_id_idx" ON "proposals_blocks_timeline_bands" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_timeline_bands_path_idx" ON "proposals_blocks_timeline_bands" USING btree ("_path");
  CREATE INDEX "proposals_blocks_pricing_options_order_idx" ON "proposals_blocks_pricing_options" USING btree ("_order");
  CREATE INDEX "proposals_blocks_pricing_options_parent_id_idx" ON "proposals_blocks_pricing_options" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_pricing_order_idx" ON "proposals_blocks_pricing" USING btree ("_order");
  CREATE INDEX "proposals_blocks_pricing_parent_id_idx" ON "proposals_blocks_pricing" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_pricing_path_idx" ON "proposals_blocks_pricing" USING btree ("_path");
  CREATE INDEX "proposals_blocks_credentials_points_order_idx" ON "proposals_blocks_credentials_points" USING btree ("_order");
  CREATE INDEX "proposals_blocks_credentials_points_parent_id_idx" ON "proposals_blocks_credentials_points" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_credentials_order_idx" ON "proposals_blocks_credentials" USING btree ("_order");
  CREATE INDEX "proposals_blocks_credentials_parent_id_idx" ON "proposals_blocks_credentials" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_credentials_path_idx" ON "proposals_blocks_credentials" USING btree ("_path");
  CREATE INDEX "proposals_blocks_credentials_image_idx" ON "proposals_blocks_credentials" USING btree ("image_id");
  CREATE INDEX "proposals_blocks_faq_items_order_idx" ON "proposals_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "proposals_blocks_faq_items_parent_id_idx" ON "proposals_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_faq_order_idx" ON "proposals_blocks_faq" USING btree ("_order");
  CREATE INDEX "proposals_blocks_faq_parent_id_idx" ON "proposals_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_faq_path_idx" ON "proposals_blocks_faq" USING btree ("_path");
  CREATE INDEX "proposals_blocks_highlights_cards_order_idx" ON "proposals_blocks_highlights_cards" USING btree ("_order");
  CREATE INDEX "proposals_blocks_highlights_cards_parent_id_idx" ON "proposals_blocks_highlights_cards" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_highlights_order_idx" ON "proposals_blocks_highlights" USING btree ("_order");
  CREATE INDEX "proposals_blocks_highlights_parent_id_idx" ON "proposals_blocks_highlights" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_highlights_path_idx" ON "proposals_blocks_highlights" USING btree ("_path");
  ALTER TABLE "proposals_blocks_cover" ADD CONSTRAINT "proposals_blocks_cover_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "proposals_blocks_cover_logo_idx" ON "proposals_blocks_cover" USING btree ("logo_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "proposals_blocks_cover_split" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_cover_centred" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_summary_list_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_summary_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_summary_columns_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_summary_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_problem_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_problem" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_stats_row_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_stats_row" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_stats_split_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_stats_split" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_stats_sum_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_stats_sum" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_comparison_panels_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_comparison_panels_excluded" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_comparison_panels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_comparison_table_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_comparison_table_excluded" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_comparison_table" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_gallery_feature_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_gallery_feature" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_gallery_grid_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_gallery_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_offer_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_offer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_scope_included" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_scope_safeguards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_scope" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_timeline_gantt_phases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_timeline_gantt_notes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_timeline_gantt" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_timeline_bands_phases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_timeline_bands_notes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_timeline_bands" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_pricing_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_pricing" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_credentials_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_credentials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_highlights_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "proposals_blocks_highlights" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "proposals_blocks_cover_split" CASCADE;
  DROP TABLE "proposals_blocks_cover_centred" CASCADE;
  DROP TABLE "proposals_blocks_summary_list_items" CASCADE;
  DROP TABLE "proposals_blocks_summary_list" CASCADE;
  DROP TABLE "proposals_blocks_summary_columns_items" CASCADE;
  DROP TABLE "proposals_blocks_summary_columns" CASCADE;
  DROP TABLE "proposals_blocks_problem_points" CASCADE;
  DROP TABLE "proposals_blocks_problem" CASCADE;
  DROP TABLE "proposals_blocks_stats_row_stats" CASCADE;
  DROP TABLE "proposals_blocks_stats_row" CASCADE;
  DROP TABLE "proposals_blocks_stats_split_stats" CASCADE;
  DROP TABLE "proposals_blocks_stats_split" CASCADE;
  DROP TABLE "proposals_blocks_stats_sum_stats" CASCADE;
  DROP TABLE "proposals_blocks_stats_sum" CASCADE;
  DROP TABLE "proposals_blocks_comparison_panels_rows" CASCADE;
  DROP TABLE "proposals_blocks_comparison_panels_excluded" CASCADE;
  DROP TABLE "proposals_blocks_comparison_panels" CASCADE;
  DROP TABLE "proposals_blocks_comparison_table_rows" CASCADE;
  DROP TABLE "proposals_blocks_comparison_table_excluded" CASCADE;
  DROP TABLE "proposals_blocks_comparison_table" CASCADE;
  DROP TABLE "proposals_blocks_gallery_feature_items" CASCADE;
  DROP TABLE "proposals_blocks_gallery_feature" CASCADE;
  DROP TABLE "proposals_blocks_gallery_grid_items" CASCADE;
  DROP TABLE "proposals_blocks_gallery_grid" CASCADE;
  DROP TABLE "proposals_blocks_offer_facts" CASCADE;
  DROP TABLE "proposals_blocks_offer" CASCADE;
  DROP TABLE "proposals_blocks_scope_included" CASCADE;
  DROP TABLE "proposals_blocks_scope_safeguards" CASCADE;
  DROP TABLE "proposals_blocks_scope" CASCADE;
  DROP TABLE "proposals_blocks_timeline_gantt_phases" CASCADE;
  DROP TABLE "proposals_blocks_timeline_gantt_notes" CASCADE;
  DROP TABLE "proposals_blocks_timeline_gantt" CASCADE;
  DROP TABLE "proposals_blocks_timeline_bands_phases" CASCADE;
  DROP TABLE "proposals_blocks_timeline_bands_notes" CASCADE;
  DROP TABLE "proposals_blocks_timeline_bands" CASCADE;
  DROP TABLE "proposals_blocks_pricing_options" CASCADE;
  DROP TABLE "proposals_blocks_pricing" CASCADE;
  DROP TABLE "proposals_blocks_credentials_points" CASCADE;
  DROP TABLE "proposals_blocks_credentials" CASCADE;
  DROP TABLE "proposals_blocks_faq_items" CASCADE;
  DROP TABLE "proposals_blocks_faq" CASCADE;
  DROP TABLE "proposals_blocks_highlights_cards" CASCADE;
  DROP TABLE "proposals_blocks_highlights" CASCADE;
  ALTER TABLE "proposals_blocks_cover" DROP CONSTRAINT "proposals_blocks_cover_logo_id_media_id_fk";
  
  DROP INDEX "proposals_blocks_cover_logo_idx";
  ALTER TABLE "proposals_blocks_cover" DROP COLUMN "subtitle";
  ALTER TABLE "proposals_blocks_cover" DROP COLUMN "logo_id";
  ALTER TABLE "proposals_blocks_next_steps" DROP COLUMN "message";`)
}
