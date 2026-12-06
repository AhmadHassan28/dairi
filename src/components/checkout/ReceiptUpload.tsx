"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";

type Props = { orderNumber?: string; phone?: string };

export default function ReceiptUpload({ orderNumber = "", phone = "" }: Props) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    const response = await fetch("/api/receipt-upload", { method: "POST", body: new FormData(event.currentTarget) });
    const body = (await response.json()) as { error?: string; message?: string };
    setBusy(false);
    setMessage(response.ok ? body.message ?? "Receipt uploaded." : body.error ?? "Upload failed.");
  }

  function validateFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file && file.size > 5 * 1024 * 1024) {
      event.target.value = "";
      setMessage("Upload a file up to 5 MB.");
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-3" aria-label="Upload bank transfer receipt">
      <input type="hidden" name="orderNumber" value={orderNumber} />
      <input type="hidden" name="phone" value={phone} />
      <label htmlFor="payment-receipt" className="font-label text-label-md text-ink-dark">Optional payment receipt</label>
      <input id="payment-receipt" name="file" type="file" accept="image/jpeg,image/png,image/webp,application/pdf" onChange={validateFile} required className="block w-full rounded-md border border-cream-border bg-card-surface p-3 text-body-md" />
      <button type="submit" disabled={busy || !orderNumber || !phone} className="self-start rounded-full bg-pail-blue px-5 py-3 font-label text-label-md text-light-on-primary disabled:cursor-not-allowed disabled:opacity-50">
        {busy ? "Uploading…" : "Upload receipt"}
      </button>
      {message && <p role="status" className="text-body-md text-ink-muted">{message}</p>}
    </form>
  );
}
