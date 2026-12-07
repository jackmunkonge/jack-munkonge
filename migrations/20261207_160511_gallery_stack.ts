import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "proposals_blocks_gallery_stack_later" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL
  );
  
  CREATE TABLE "proposals_blocks_gallery_stack" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar NOT NULL,
  	"text" varchar,
  	"image_id" integer NOT NULL,
  	"title" varchar NOT NULL,
  	"caption" varchar,
  	"later_label" varchar DEFAULT 'On the call',
  	"note" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "proposals_blocks_gallery_stack_later" ADD CONSTRAINT "proposals_blocks_gallery_stack_later_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals_blocks_gallery_stack"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proposals_blocks_gallery_stack" ADD CONSTRAINT "proposals_blocks_gallery_stack_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "proposals_blocks_gallery_stack" ADD CONSTRAINT "proposals_blocks_gallery_stack_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proposals"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "proposals_blocks_gallery_stack_later_order_idx" ON "proposals_blocks_gallery_stack_later" USING btree ("_order");
  CREATE INDEX "proposals_blocks_gallery_stack_later_parent_id_idx" ON "proposals_blocks_gallery_stack_later" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_gallery_stack_order_idx" ON "proposals_blocks_gallery_stack" USING btree ("_order");
  CREATE INDEX "proposals_blocks_gallery_stack_parent_id_idx" ON "proposals_blocks_gallery_stack" USING btree ("_parent_id");
  CREATE INDEX "proposals_blocks_gallery_stack_path_idx" ON "proposals_blocks_gallery_stack" USING btree ("_path");
  CREATE INDEX "proposals_blocks_gallery_stack_image_idx" ON "proposals_blocks_gallery_stack" USING btree ("image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "proposals_blocks_gallery_stack_later" CASCADE;
  DROP TABLE "proposals_blocks_gallery_stack" CASCADE;`)
}
