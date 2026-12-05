-- CreateTable
CREATE TABLE "favorite" (
    "user_id" INTEGER NOT NULL,
    "product_id" INTEGER NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY ("user_id", "product_id"),
    CONSTRAINT "favorite_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user" ("id_user") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "favorite_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "product" ("id_product") ON DELETE RESTRICT ON UPDATE CASCADE
);
