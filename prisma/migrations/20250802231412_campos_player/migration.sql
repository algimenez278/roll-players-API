/*
  Warnings:

  - You are about to drop the column `character` on the `Player` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `Player` table. All the data in the column will be lost.
  - Added the required column `class` to the `Player` table without a default value. This is not possible if the table is not empty.
  - Added the required column `level` to the `Player` table without a default value. This is not possible if the table is not empty.
  - Added the required column `race` to the `Player` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Player" DROP COLUMN "character",
DROP COLUMN "createdAt",
ADD COLUMN     "class" TEXT NOT NULL,
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "level" INTEGER NOT NULL,
ADD COLUMN     "race" TEXT NOT NULL;
