/*
  Warnings:

  - You are about to drop the column `rt` on the `USER` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_USER" (
    "id_user" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "date_birth" DATETIME,
    "refresh_token" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME
);
INSERT INTO "new_USER" ("created_at", "date_birth", "email", "id_user", "name", "password", "updated_at", "username") SELECT "created_at", "date_birth", "email", "id_user", "name", "password", "updated_at", "username" FROM "USER";
DROP TABLE "USER";
ALTER TABLE "new_USER" RENAME TO "USER";
CREATE UNIQUE INDEX "USER_id_user_key" ON "USER"("id_user");
CREATE UNIQUE INDEX "USER_email_key" ON "USER"("email");
CREATE UNIQUE INDEX "USER_username_key" ON "USER"("username");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
