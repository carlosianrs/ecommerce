/*
  Warnings:

  - You are about to drop the column `user_created_id` on the `role` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_role" (
    "id_role" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "user_updated_id" INTEGER,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME,
    CONSTRAINT "role_user_updated_id_fkey" FOREIGN KEY ("user_updated_id") REFERENCES "user" ("id_user") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_role" ("created_at", "id_role", "name", "updated_at", "user_updated_id") SELECT "created_at", "id_role", "name", "updated_at", "user_updated_id" FROM "role";
DROP TABLE "role";
ALTER TABLE "new_role" RENAME TO "role";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
