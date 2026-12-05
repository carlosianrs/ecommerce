/*
  Warnings:

  - Added the required column `access_id` to the `permission` table without a default value. This is not possible if the table is not empty.
  - Added the required column `active` to the `price` table without a default value. This is not possible if the table is not empty.

*/
-- CreateTable
CREATE TABLE "access" (
    "id_access" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "user_created_id" INTEGER NOT NULL,
    "user_updated_id" INTEGER,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME,
    CONSTRAINT "access_user_created_id_fkey" FOREIGN KEY ("user_created_id") REFERENCES "user" ("id_user") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "access_user_updated_id_fkey" FOREIGN KEY ("user_updated_id") REFERENCES "user" ("id_user") ON DELETE SET NULL ON UPDATE CASCADE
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
    "access_id" INTEGER NOT NULL,
    "role_id" INTEGER NOT NULL,
    "user_created_id" INTEGER NOT NULL,
    "user_updated_id" INTEGER,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME,
    CONSTRAINT "permission_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "role" ("id_role") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "permission_access_id_fkey" FOREIGN KEY ("access_id") REFERENCES "access" ("id_access") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "permission_user_created_id_fkey" FOREIGN KEY ("user_created_id") REFERENCES "user" ("id_user") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "permission_user_updated_id_fkey" FOREIGN KEY ("user_updated_id") REFERENCES "user" ("id_user") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_permission" ("create", "created_at", "delete", "id_permission", "name", "read", "role_id", "update", "updated_at", "user_created_id", "user_updated_id") SELECT "create", "created_at", "delete", "id_permission", "name", "read", "role_id", "update", "updated_at", "user_created_id", "user_updated_id" FROM "permission";
DROP TABLE "permission";
ALTER TABLE "new_permission" RENAME TO "permission";
CREATE TABLE "new_price" (
    "id_price" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "type" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL,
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
INSERT INTO "new_price" ("created_at", "id_price", "product_id", "type", "updated_at", "user_created_id", "user_updated_id", "value") SELECT "created_at", "id_price", "product_id", "type", "updated_at", "user_created_id", "user_updated_id", "value" FROM "price";
DROP TABLE "price";
ALTER TABLE "new_price" RENAME TO "price";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
