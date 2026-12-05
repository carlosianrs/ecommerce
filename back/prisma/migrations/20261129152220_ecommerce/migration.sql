/*
  Warnings:

  - You are about to drop the `access` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the column `access_id` on the `permission` table. All the data in the column will be lost.

*/
-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "access";
PRAGMA foreign_keys=on;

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
INSERT INTO "new_permission" ("create", "created_at", "delete", "id_permission", "name", "read", "role_id", "update", "updated_at", "user_created_id", "user_updated_id") SELECT "create", "created_at", "delete", "id_permission", "name", "read", "role_id", "update", "updated_at", "user_created_id", "user_updated_id" FROM "permission";
DROP TABLE "permission";
ALTER TABLE "new_permission" RENAME TO "permission";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
