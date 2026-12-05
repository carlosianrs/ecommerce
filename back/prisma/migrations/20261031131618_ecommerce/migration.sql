/*
  Warnings:

  - You are about to drop the column `category_id` on the `product` table. All the data in the column will be lost.

*/
-- CreateTable
CREATE TABLE "product_category" (
    "product_id" INTEGER NOT NULL,
    "category_id" INTEGER NOT NULL,
    CONSTRAINT "product_category_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "product" ("id_product") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "product_category_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "category" ("id_category") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_product" (
    "id_product" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "user_created_id" INTEGER NOT NULL,
    "user_updated_id" INTEGER,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME,
    CONSTRAINT "product_user_created_id_fkey" FOREIGN KEY ("user_created_id") REFERENCES "user" ("id_user") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "product_user_updated_id_fkey" FOREIGN KEY ("user_updated_id") REFERENCES "user" ("id_user") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_product" ("created_at", "description", "id_product", "name", "updated_at", "user_created_id", "user_updated_id") SELECT "created_at", "description", "id_product", "name", "updated_at", "user_created_id", "user_updated_id" FROM "product";
DROP TABLE "product";
ALTER TABLE "new_product" RENAME TO "product";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "product_category_product_id_category_id_key" ON "product_category"("product_id", "category_id");
