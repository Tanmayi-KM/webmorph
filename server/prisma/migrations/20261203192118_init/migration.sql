-- CreateTable
CREATE TABLE "UserTask" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "userInput" TEXT NOT NULL,
    "detectedIntent" TEXT NOT NULL,
    "confidence" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "UserPreference" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "userKey" TEXT NOT NULL DEFAULT 'demo-user',
    "preferredLayout" TEXT NOT NULL DEFAULT 'OVERVIEW',
    "displaySettings" TEXT NOT NULL DEFAULT '{"compactMode":false,"actionFirst":false,"confidenceBoost":0}',
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Feedback" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "selectedIntent" TEXT NOT NULL,
    "rating" TEXT NOT NULL,
    "feedbackMessage" TEXT NOT NULL DEFAULT '',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "ActivityHistory" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "activityDescription" TEXT NOT NULL,
    "activityType" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateIndex
CREATE UNIQUE INDEX "UserPreference_userKey_key" ON "UserPreference"("userKey");
