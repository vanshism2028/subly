-- AlterTable
ALTER TABLE "Listing" ADD COLUMN "coverImageUrl" TEXT;
ALTER TABLE "Listing" ADD COLUMN "latitude" REAL;
ALTER TABLE "Listing" ADD COLUMN "longitude" REAL;

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
