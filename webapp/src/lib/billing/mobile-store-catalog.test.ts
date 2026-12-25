import test from "node:test";
import assert from "node:assert/strict";
import {
  planFromMobileStoreProductId,
  pickHigherSubscriptionPlan,
} from "./mobile-store-catalog";

test("planFromMobileStoreProductId", () => {
  assert.equal(planFromMobileStoreProductId("arcana_pro_yearly"), "PRO");
  assert.equal(planFromMobileStoreProductId("arcana_plus_monthly"), "PLUS");
  assert.equal(planFromMobileStoreProductId("unknown"), null);
});

test("pickHigherSubscriptionPlan", () => {
  assert.equal(pickHigherSubscriptionPlan("PLUS", "PRO"), "PRO");
  assert.equal(pickHigherSubscriptionPlan("PRO", "PLUS"), "PRO");
});