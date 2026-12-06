import { describe, expect, it } from "vitest";
import { handlePaymentWebhook } from "./webhook";

const payload = JSON.stringify({
  event_id: "evt-demo",
  order_number: "DAI-DEMO",
  status: "verified",
  amount_rupees: 300,
});

describe("payment webhooks", () => {
  it("keeps dormant gateways disabled without a provider secret", async () => {
    const response = await handlePaymentWebhook(new Request("http://localhost", { body: payload, method: "POST" }), "safepay", undefined);
    expect(response.status).toBe(503);
  });

  it("rejects a payload with an invalid signature before touching the database", async () => {
    const response = await handlePaymentWebhook(new Request("http://localhost", {
      body: payload,
      method: "POST",
      headers: { "x-signature": "not-valid" },
    }), "safepay", "demo-secret");
    expect(response.status).toBe(401);
  });

});
