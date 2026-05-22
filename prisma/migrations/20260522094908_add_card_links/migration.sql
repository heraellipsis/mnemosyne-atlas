-- CreateTable
CREATE TABLE "_CardLinks" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,
    CONSTRAINT "_CardLinks_A_fkey" FOREIGN KEY ("A") REFERENCES "Card" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_CardLinks_B_fkey" FOREIGN KEY ("B") REFERENCES "Card" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "_CardLinks_AB_unique" ON "_CardLinks"("A", "B");

-- CreateIndex
CREATE INDEX "_CardLinks_B_index" ON "_CardLinks"("B");
