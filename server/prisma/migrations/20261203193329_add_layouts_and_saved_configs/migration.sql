-- CreateTable
CREATE TABLE "DashboardLayout" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "intent" TEXT NOT NULL,
    "layoutName" TEXT NOT NULL,
    "configJson" TEXT NOT NULL,
    "userInput" TEXT NOT NULL DEFAULT '',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "UserSavedConfiguration" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "intent" TEXT NOT NULL,
    "layoutName" TEXT NOT NULL,
    "layoutConfig" TEXT NOT NULL,
    "isCompact" BOOLEAN NOT NULL DEFAULT false,
    "pinnedComponents" TEXT NOT NULL DEFAULT '[]',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_UserPreference" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "userKey" TEXT NOT NULL DEFAULT 'demo-user',
    "preferredLayout" TEXT NOT NULL DEFAULT 'OVERVIEW',
    "displaySettings" TEXT NOT NULL DEFAULT '{"compactMode":false,"actionFirst":false,"confidenceBoost":0,"theme":"dark"}',
    "pinnedComponents" TEXT NOT NULL DEFAULT '[]',
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_UserPreference" ("displaySettings", "id", "preferredLayout", "updatedAt", "userKey") SELECT "displaySettings", "id", "preferredLayout", "updatedAt", "userKey" FROM "UserPreference";
DROP TABLE "UserPreference";
ALTER TABLE "new_UserPreference" RENAME TO "UserPreference";
CREATE UNIQUE INDEX "UserPreference_userKey_key" ON "UserPreference"("userKey");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
