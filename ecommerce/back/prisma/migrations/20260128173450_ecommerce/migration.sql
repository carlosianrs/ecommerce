/*
  Warnings:

  - You are about to drop the column `search` on the `permission` table. All the data in the column will be lost.
  - Added the required column `read` to the `permission` table without a default value. This is not possible if the table is not empty.

*/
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
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME,
    CONSTRAINT "permission_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "role" ("id_role") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_permission" ("create", "created_at", "delete", "id_permission", "name", "role_id", "update", "updated_at") SELECT "create", "created_at", "delete", "id_permission", "name", "role_id", "update", "updated_at" FROM "permission";
DROP TABLE "permission";
ALTER TABLE "new_permission" RENAME TO "permission";
CREATE UNIQUE INDEX "permission_id_permission_key" ON "permission"("id_permission");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
