import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  CREATE TABLE "pages_blocks_services_linked_menus" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "category" varchar,
    "title" varchar,
    "description" varchar,
    "file_id" integer,
    "link_label" varchar DEFAULT 'View Menu'
  );

  CREATE TABLE "_pages_v_blocks_services_linked_menus" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "category" varchar,
    "title" varchar,
    "description" varchar,
    "file_id" integer,
    "link_label" varchar DEFAULT 'View Menu',
    "_uuid" varchar
  );

  ALTER TABLE "pages_blocks_services_linked_menus" ADD CONSTRAINT "pages_blocks_services_linked_menus_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_services_linked_menus" ADD CONSTRAINT "pages_blocks_services_linked_menus_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_services_linked_menus" ADD CONSTRAINT "_pages_v_blocks_services_linked_menus_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_services_linked_menus" ADD CONSTRAINT "_pages_v_blocks_services_linked_menus_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_services"("id") ON DELETE cascade ON UPDATE no action;

  CREATE INDEX "pages_blocks_services_linked_menus_order_idx" ON "pages_blocks_services_linked_menus" USING btree ("_order");
  CREATE INDEX "pages_blocks_services_linked_menus_parent_id_idx" ON "pages_blocks_services_linked_menus" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_services_linked_menus_file_idx" ON "pages_blocks_services_linked_menus" USING btree ("file_id");
  CREATE INDEX "_pages_v_blocks_services_linked_menus_order_idx" ON "_pages_v_blocks_services_linked_menus" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_services_linked_menus_parent_id_idx" ON "_pages_v_blocks_services_linked_menus" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_services_linked_menus_file_idx" ON "_pages_v_blocks_services_linked_menus" USING btree ("file_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  DROP TABLE "pages_blocks_services_linked_menus" CASCADE;
  DROP TABLE "_pages_v_blocks_services_linked_menus" CASCADE;`)
}
