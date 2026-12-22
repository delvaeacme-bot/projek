import fs from "node:fs";
import path from "node:path";

const BASE = path.join(process.cwd(), "public/sites/shopify-winter2026");
const ERROR_LOG = path.join(process.cwd(), "error.log");
const TIMEOUT_MS = 15_000;
const MAX_RETRIES = 2;

const assets = [
  // Hero
  ["chapters/hero-desktop.jpg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/herofallback.jpg?width=1800"],
  ["chapters/hero-mobile.jpg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/portrait-hero-test-fallback.jpg?width=900"],
  // Chapters Desktop
  ["chapters/sidekick-desktop.jpg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/Sidekick_Fallback.jpg?width=1800"],
  ["chapters/agentic-desktop.png", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/Agentic_fg_251207.png?width=1800"],
  ["chapters/online-desktop.jpg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/Online_Fallback.jpg?width=1800"],
  ["chapters/retail-desktop.webp", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/compressed-Fallback-Retail-Frame1-Desktop.webp?width=1800"],
  ["chapters/marketing-desktop.jpg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/Marketing_Fallback.jpg?width=1800"],
  ["chapters/checkout-desktop.jpg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/Checkout_Fallback_251209.jpg?width=1800"],
  ["chapters/operations-desktop.jpg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/Operations_Fallback.jpg?width=1800"],
  ["chapters/shopapp-desktop.jpg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/Shop_app_Fallback.jpg?width=1800"],
  ["chapters/b2b-desktop.jpg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/newProperty_1_B2B.jpg?width=1800"],
  ["chapters/finance-desktop.jpg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/Finance_Fallback.jpg?width=1800"],
  ["chapters/shipping-desktop.jpg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/Shipping_Fallback.jpg?width=1800"],
  ["chapters/developer-desktop.jpg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/Property_1_Developer.jpg?width=1800"],
  // Chapters Mobile
  ["chapters/sidekick-mobile.jpg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/Fallback_Mobile_Sidekick_2x_ae10922b-27e9-4a86-ac5d-24de7957ea02.jpg?width=900"],
  ["chapters/agentic-mobile.jpg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/Fallback_Mobile_Agentic_2x_ed265a10-0482-41f0-88a1-2be1a5b94ffc.jpg?width=900"],
  ["chapters/online-mobile.jpg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/Fallback_Mobile_Online_2x_19548bd3-08de-48b3-a780-e47cbf3fbf64.jpg?width=900"],
  ["chapters/retail-mobile.jpg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/Fallback_Mobile_Retail_2x_0adf909c-56a2-4df2-89c7-a8c53dfc4d85.jpg?width=900"],
  ["chapters/marketing-mobile.jpg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/Fallback_Mobile_Marketing_2x_9bdae360-044d-4e84-a72c-19df76beae85.jpg?width=900"],
  ["chapters/checkout-mobile.jpg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/Fallback_Mobile_Checkout_2x_3d90b8e1-3861-4d8e-975c-53c1adfbff04.jpg?width=900"],
  ["chapters/operations-mobile.jpg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/Fallback_Mobile_Operation_2x_db6348e7-2481-4c47-9a8b-076bb53775c3.jpg?width=900"],
  ["chapters/shopapp-mobile.jpg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/Fallback_Mobile_Shopapp_2x_9bda6267-e34e-470a-b8ff-7749b27e65bc.jpg?width=900"],
  ["chapters/b2b-mobile.jpg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/Fallback_Mobile_B2B_2x_1353d91d-00eb-455e-bafb-18762b0240cb.jpg?width=900"],
  ["chapters/finance-mobile.jpg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/Fallback_Mobile_Finance_2x_7fce0bd0-4a7b-4811-8eb9-a51d52fd357b.jpg?width=900"],
  ["chapters/shipping-mobile.jpg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/Fallback_Mobile_Shipping_2x_20393750-bbde-4f1f-ba88-24517c3ade74.jpg?width=900"],
  ["chapters/developer-mobile.jpg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/Fallback_Mobile_Developer_2x_a0cdd077-d691-4a02-888a-2641d7cc1c6f.jpg?width=900"],
  // SVGs & Editorial artwork
  ["svg/line-grid.svg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/Line_Grid.svg"],
  ["svg/line-grid-tablet.svg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/Line_Grid-tablet.svg"],
  // Featured product visuals
  ["products/sidekick-pulse.webp", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/compressed-pulseDesktopPoster-desktop.webp?width=1200"],
  ["products/sidekick-flow.png", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/U1_sidekick_flow_desktop-fallback.png?width=1000"],
  ["products/sidekick-analytics.webp", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/compressed-u2poster_12_9.webp?width=1000"],
  ["products/sidekick-theme.webp", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/compressed-u8poster_12_9.webp?width=1000"],
  ["products/sidekick-mobile-editor.webp", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/u16poster_desktop.webp?width=800"],
  ["products/sidekick-video-thumb.jpg", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/preview_images/620a0d8735da4d97b040b1cd98693898.thumbnail.0000000000.jpg?width=1200"],
  ["products/agentic-chatgpt.webp", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/chatgptdesktopposter_12_10.webp?width=1200"],
  ["products/online-simgym.png", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/U258_SimGym_desktop-fallback.png?width=1000"],
  ["products/online-editor.png", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/U37_Integrated_theme_editor.png?width=1000"],
  ["products/online-wordpress.png", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/U230_Wordpress.png?width=900"],
  ["products/retail-hub.webp", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/compressed-Fallback-Retail-Frame2-Desktop.webp?width=1400"],
  ["products/retail-scanner.png", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/U254_Scanner_support.png?width=900"],
  ["products/marketing-email.png", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/U105_Shopify_Email_SMS_marketing.png?width=900"],
  ["products/marketing-shop-campaigns.png", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/U113_Shop_campaigns_b91abd7b-cce5-4609-8d43-051fce88982d.png?width=900"],
  ["products/checkout-shop-pay.png", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/U95_Shop_Pay_button.png?width=900"],
  ["products/checkout-markets.png", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/U94_Markets_in_the_Checkout.png?width=900"],
  ["products/ops-transfers.png", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/U143_Flexible_inventory_transfers.png?width=900"],
  ["products/ops-watch.png", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/U133_Apple_watch_app_redesign.png?width=900"],
  ["products/shopapp-offers.png", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/U153_Offers_in_Shop.png?width=900"],
  ["products/b2b-collective.png", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/U71_Shopify_Collective_globally_available.png?width=900"],
  ["products/b2b-ach.png", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/U75_b2b_ACH_payments.png?width=900"],
  ["products/finance-payouts.png", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/U158_Automated_transfers_for_Shopify_Balance_payouts.png?width=900"],
  ["products/finance-spend.png", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/U163_Spend_controls_secondary_cardholders_for_Balance.png?width=900"],
  ["products/shipping-fedex.png", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/U117_FedEx_One_Rate_Return_Labels_6-col.png?width=900"],
  ["products/shipping-packaging.png", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/U122_Variant_default_packaging.png?width=900"],
  ["products/dev-mcp.png", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/U271_Checkout_MCP.png?width=900"],
  ["products/dev-checkout-web.png", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/U183_Checkout_for_web_f222b0b3-24d2-4ee2-aff2-ebf8ffb4a766.png?width=900"],
  ["products/dev-intents.png", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/U229_Admin_Intents_API.png?width=900"],
  ["products/dev-tangle.png", "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/U267_Tangle.png?width=900"],
];

async function fetchWithRetry(url) {
  let lastError;
  for (let attempt = 1; attempt <= MAX_RETRIES + 1; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": "Mozilla/5.0" },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length === 0) throw new Error("Empty response body");
      return { buf, contentType: res.headers.get("content-type"), attempt };
    } catch (err) {
      lastError = err;
      if (attempt <= MAX_RETRIES) {
        const reason =
          err?.name === "TimeoutError"
            ? `timeout after ${TIMEOUT_MS}ms`
            : err?.message || String(err);
        console.warn(`RETRY ${attempt}/${MAX_RETRIES} ${url}: ${reason}`);
      }
    }
  }
  throw lastError;
}

async function run() {
  const startedAt = new Date().toISOString();
  let saved = 0;
  let skipped = 0;
  let failed = 0;
  const errors = [];

  // Sequential by design (concurrency = 1).
  for (const [rel, url] of assets) {
    const dest = path.join(BASE, rel);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 0) {
      skipped++;
      continue;
    }

    fs.mkdirSync(path.dirname(dest), { recursive: true });
    try {
      const { buf, contentType, attempt } = await fetchWithRetry(url);
      const tmp = `${dest}.part`;
      fs.writeFileSync(tmp, buf);
      fs.renameSync(tmp, dest);
      saved++;
      console.log(
        `OK ${rel} (${Math.round(buf.length / 1024)}KB, ${contentType}, attempt ${attempt})`,
      );
    } catch (err) {
      failed++;
      const message =
        err?.name === "TimeoutError"
          ? `timeout after ${TIMEOUT_MS}ms`
          : err?.message || String(err);
      const line = `[${new Date().toISOString()}] FAIL ${rel} <${url}>: ${message} (after ${MAX_RETRIES + 1} attempts)`;
      errors.push(line);
      console.error(line);
    }
  }

  const summary = `\n--- run ${startedAt} | saved=${saved} skipped=${skipped} failed=${failed} total=${assets.length} ---\n`;
  const logBody =
    errors.length > 0
      ? `${errors.join("\n")}${summary}`
      : `${summary.trim()}\nno errors; all assets present (reused from disk)\n`;
  fs.writeFileSync(ERROR_LOG, logBody);
  console.log(
    `Done: ${saved} saved, ${skipped} skipped (already existed), ${failed} failed, ${assets.length} total.`,
  );
  if (errors.length > 0) process.exitCode = 1;
}

run();
