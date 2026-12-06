import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "homepage" ADD COLUMN "feature_image_id" integer;
  ALTER TABLE "homepage" ADD COLUMN "feature_caption" varchar;
  ALTER TABLE "homepage" ADD COLUMN "feature_detail" varchar;
  ALTER TABLE "homepage" ADD CONSTRAINT "homepage_feature_image_id_media_id_fk" FOREIGN KEY ("feature_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "homepage_feature_feature_image_idx" ON "homepage" USING btree ("feature_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "homepage" DROP CONSTRAINT "homepage_feature_image_id_media_id_fk";
  
  DROP INDEX "homepage_feature_feature_image_idx";
  ALTER TABLE "homepage" DROP COLUMN "feature_image_id";
  ALTER TABLE "homepage" DROP COLUMN "feature_caption";
  ALTER TABLE "homepage" DROP COLUMN "feature_detail";`)
}
