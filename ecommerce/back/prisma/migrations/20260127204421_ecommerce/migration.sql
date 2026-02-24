/*
  Warnings:

  - A unique constraint covering the columns `[email]` on the table `USER` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[username]` on the table `USER` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "USER" ADD COLUMN "date_birth" DATETIME;

-- CreateIndex
CREATE UNIQUE INDEX "USER_email_key" ON "USER"("email");

-- CreateIndex
CREATE UNIQUE INDEX "USER_username_key" ON "USER"("username");
