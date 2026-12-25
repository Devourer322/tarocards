import { NextResponse } from "next/server";
import { getSessionUserFromRequest } from "@/lib/auth/session";
import { isMobileAuthEnabled } from "@/lib/auth/is-mobile-auth-enabled";
import { MOBILE_STORE_PRODUCTS } from "@/lib/billing/mobile-store-catalog";

export async function GET(request: Request) {
  if (!isMobileAuthEnabled()) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const sessionUser = await getSessionUserFromRequest(request);

  if (!sessionUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({
    products: MOBILE_STORE_PRODUCTS,
    currentPlan: sessionUser.subscriptionPlan,
    devVerifyAvailable:
      process.env.NODE_ENV === "development" && process.env.MOBILE_IAP_DEV_VERIFY === "true",
  });
}