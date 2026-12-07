import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "reels" ALTER COLUMN "action_type" SET DATA TYPE text;
  ALTER TABLE "reels" ALTER COLUMN "action_type" SET DEFAULT 'link'::text;
  DROP TYPE "public"."enum_reels_action_type";
  UPDATE "reels" SET "action_type" = 'video' WHERE "action_type" IN ('youtube', 'file');
  CREATE TYPE "public"."enum_reels_action_type" AS ENUM('link', 'video');
  ALTER TABLE "reels" ALTER COLUMN "action_type" SET DEFAULT 'link'::"public"."enum_reels_action_type";
  ALTER TABLE "reels" ALTER COLUMN "action_type" SET DATA TYPE "public"."enum_reels_action_type" USING "action_type"::"public"."enum_reels_action_type";
  ALTER TABLE "videos" ALTER COLUMN "action_type" SET DATA TYPE text;
  ALTER TABLE "videos" ALTER COLUMN "action_type" SET DEFAULT 'video'::text;
  DROP TYPE "public"."enum_videos_action_type";
  UPDATE "videos" SET "action_type" = 'video' WHERE "action_type" IN ('youtube', 'file');
  CREATE TYPE "public"."enum_videos_action_type" AS ENUM('link', 'video');
  ALTER TABLE "videos" ALTER COLUMN "action_type" SET DEFAULT 'video'::"public"."enum_videos_action_type";
  ALTER TABLE "videos" ALTER COLUMN "action_type" SET DATA TYPE "public"."enum_videos_action_type" USING "action_type"::"public"."enum_videos_action_type";`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "reels" ALTER COLUMN "action_type" SET DATA TYPE text;
  ALTER TABLE "reels" ALTER COLUMN "action_type" SET DEFAULT 'link'::text;
  DROP TYPE "public"."enum_reels_action_type";
  UPDATE "reels" SET "action_type" = CASE WHEN "action_url" ~* '(youtube(-nocookie)?\\.com|youtu\\.be)/' THEN 'youtube' ELSE 'file' END WHERE "action_type" = 'video';
  CREATE TYPE "public"."enum_reels_action_type" AS ENUM('link', 'youtube', 'file');
  ALTER TABLE "reels" ALTER COLUMN "action_type" SET DEFAULT 'link'::"public"."enum_reels_action_type";
  ALTER TABLE "reels" ALTER COLUMN "action_type" SET DATA TYPE "public"."enum_reels_action_type" USING "action_type"::"public"."enum_reels_action_type";
  ALTER TABLE "videos" ALTER COLUMN "action_type" SET DATA TYPE text;
  ALTER TABLE "videos" ALTER COLUMN "action_type" SET DEFAULT 'file'::text;
  DROP TYPE "public"."enum_videos_action_type";
  UPDATE "videos" SET "action_type" = CASE WHEN "action_url" ~* '(youtube(-nocookie)?\\.com|youtu\\.be)/' THEN 'youtube' ELSE 'file' END WHERE "action_type" = 'video';
  CREATE TYPE "public"."enum_videos_action_type" AS ENUM('link', 'youtube', 'file');
  ALTER TABLE "videos" ALTER COLUMN "action_type" SET DEFAULT 'file'::"public"."enum_videos_action_type";
  ALTER TABLE "videos" ALTER COLUMN "action_type" SET DATA TYPE "public"."enum_videos_action_type" USING "action_type"::"public"."enum_videos_action_type";`)
}
