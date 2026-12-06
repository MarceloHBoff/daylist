alter table public.shopping_items
  add column "targetPrice" numeric(12, 2),
  add constraint shopping_items_target_price_check
    check ("targetPrice" is null or "targetPrice" >= 0);
