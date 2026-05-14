import { test, expect } from "@playwright/test";

test("GET /api/alpaca/orders returns orders list", async ({ page }) => {
  const res = await page.request.get("/api/alpaca/orders");
  expect(res.ok()).toBeTruthy();
  const data = await res.json();
  expect(data.orders).toBeDefined();
});