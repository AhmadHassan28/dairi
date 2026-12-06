import { escapeHtml, shell, type LowStockPayload } from "./common";

export function ownerLowStockEmail(payload: LowStockPayload) {
  const lines = payload.variants.map((variant) => `${variant.name} ${variant.size}: ${variant.remaining}`).join("\n");
  return { subject: "Dairi low-stock alert", html: shell("Low-stock alert", `<p>The following variants need attention:</p><ul>${payload.variants.map((variant) => `<li>${escapeHtml(variant.name)} — ${escapeHtml(variant.size)}: ${escapeHtml(variant.remaining)}</li>`).join("")}</ul>`), text: `Low-stock alert\n${lines}` };
}
