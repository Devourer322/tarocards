import test from "node:test";
import assert from "node:assert/strict";
import {
  MOBILE_STORE_PRODUCTS,
  planFromMobileStoreProductId,
  pickHigherSubscriptionPlan,
} from "./mobile-store-catalog";

test("MOBILE_STORE_PRODUCTS — только Plus 1/3/6/12", () => {
  assert.equal(MOBILE_STORE_PRODUCTS.length, 4);
  assert.ok(MOBILE_STORE_PRODUCTS.every((p) => p.plan === "PLUS"));
  assert.deepEqual(
    MOBILE_STORE_PRODUCTS.map((p) => p.months),
    [1, 3, 6, 12],
  );
});

test("planFromMobileStoreProductId", () => {
  assert.equal(planFromMobileStoreProductId("arcana_plus_1m"), "PLUS");
  assert.equal(planFromMobileStoreProductId("arcana_plus_12m"), "PLUS");
  assert.equal(planFromMobileStoreProductId("arcana_pro_yearly"), "PRO");
  assert.equal(planFromMobileStoreProductId("arcana_plus_monthly"), "PLUS");
  assert.equal(planFromMobileStoreProductId("unknown"), null);
});

test("pickHigherSubscriptionPlan", () => {
  assert.equal(pickHigherSubscriptionPlan("PLUS", "PRO"), "PRO");
  assert.equal(pickHigherSubscriptionPlan("PRO", "PLUS"), "PRO");
});