-- Additive schema change. Existing purchase_orders rows remain unchanged.
ALTER TABLE "purchase_orders" ADD COLUMN "nama_konsumen" TEXT;
