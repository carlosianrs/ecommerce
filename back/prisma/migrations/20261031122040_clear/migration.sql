/*
  Warnings:

  - Added the required column `user_created_id` to the `permission` table without a default value. This is not possible if the table is not empty.
  - Added the required column `user_created_id` to the `role` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "phone_id_phone_key";

-- DropIndex
DROP INDEX "user_id_user_key";

-- CreateTable
CREATE TABLE "category" (
    "id_category" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "category_parent_id" INTEGER,
    "user_created_id" INTEGER NOT NULL,
    "user_updated_id" INTEGER,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME,
    CONSTRAINT "category_category_parent_id_fkey" FOREIGN KEY ("category_parent_id") REFERENCES "category" ("id_category") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "category_user_created_id_fkey" FOREIGN KEY ("user_created_id") REFERENCES "user" ("id_user") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "category_user_updated_id_fkey" FOREIGN KEY ("user_updated_id") REFERENCES "user" ("id_user") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "product" (
    "id_product" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "category_id" INTEGER NOT NULL,
    "user_created_id" INTEGER NOT NULL,
    "user_updated_id" INTEGER,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME,
    CONSTRAINT "product_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "category" ("id_category") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "product_user_created_id_fkey" FOREIGN KEY ("user_created_id") REFERENCES "user" ("id_user") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "product_user_updated_id_fkey" FOREIGN KEY ("user_updated_id") REFERENCES "user" ("id_user") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "photo" (
    "id_photo" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "type" INTEGER NOT NULL,
    "entity_body" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "main" BOOLEAN NOT NULL,
    "user_created_id" INTEGER NOT NULL,
    "user_updated_id" INTEGER,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME,
    CONSTRAINT "photo_user_created_id_fkey" FOREIGN KEY ("user_created_id") REFERENCES "user" ("id_user") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "photo_user_updated_id_fkey" FOREIGN KEY ("user_updated_id") REFERENCES "user" ("id_user") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "price" (
    "id_price" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "type" TEXT NOT NULL,
    "value" INTEGER NOT NULL,
    "product_id" INTEGER NOT NULL,
    "user_created_id" INTEGER NOT NULL,
    "user_updated_id" INTEGER,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME,
    CONSTRAINT "price_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "product" ("id_product") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "price_user_created_id_fkey" FOREIGN KEY ("user_created_id") REFERENCES "user" ("id_user") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "price_user_updated_id_fkey" FOREIGN KEY ("user_updated_id") REFERENCES "user" ("id_user") ON DELETE SET NULL ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_permission" (
    "id_permission" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "create" BOOLEAN NOT NULL,
    "read" BOOLEAN NOT NULL,
    "update" BOOLEAN NOT NULL,
    "delete" BOOLEAN NOT NULL,
    "role_id" INTEGER NOT NULL,
    "user_created_id" INTEGER NOT NULL,
    "user_updated_id" INTEGER,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME,
    CONSTRAINT "permission_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "role" ("id_role") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "permission_user_created_id_fkey" FOREIGN KEY ("user_created_id") REFERENCES "user" ("id_user") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "permission_user_updated_id_fkey" FOREIGN KEY ("user_updated_id") REFERENCES "user" ("id_user") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_permission" ("create", "created_at", "delete", "id_permission", "name", "read", "role_id", "update", "updated_at") SELECT "create", "created_at", "delete", "id_permission", "name", "read", "role_id", "update", "updated_at" FROM "permission";
DROP TABLE "permission";
ALTER TABLE "new_permission" RENAME TO "permission";
CREATE TABLE "new_role" (
    "id_role" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "user_created_id" INTEGER NOT NULL,
    "user_updated_id" INTEGER,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME,
    CONSTRAINT "role_user_created_id_fkey" FOREIGN KEY ("user_created_id") REFERENCES "user" ("id_user") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "role_user_updated_id_fkey" FOREIGN KEY ("user_updated_id") REFERENCES "user" ("id_user") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_role" ("created_at", "id_role", "name", "updated_at") SELECT "created_at", "id_role", "name", "updated_at" FROM "role";
DROP TABLE "role";
ALTER TABLE "new_role" RENAME TO "role";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
