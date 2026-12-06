# Dairi storefront

Next.js storefront for Dairi dairy and honey orders.

## Getting Started

Copy `.env.example` to `.env.local`, then add the local Supabase values. Never commit
`.env.local`. For Phase A owner email alerts, add `RESEND_API_KEY`, `EMAIL_FROM`,
`OWNER_NOTIFY_EMAIL`, and `EMAIL_RETRY_SECRET`; keep `EMAIL_CUSTOMER_ENABLED=false` until
customer email content and a verified sending domain are approved.

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

The order email outbox migration is intentionally reviewed before applying. After reviewing
`supabase/migrations/20261207100000_prompt13_email_outbox.sql`, apply the linked Supabase
migrations with `npx supabase db push`.

## Owner email alerts

Owner alerts are server-only and never block order creation if Resend fails. Failed alerts are
stored in `email_outbox` and can be retried with `POST /api/email/retry` using the
`x-email-retry-secret` header. The customer email templates are present but disabled unless
`EMAIL_CUSTOMER_ENABLED=true`.

## WhatsApp

WhatsApp order links use `NEXT_PUBLIC_DAIRY_WHATSAPP` and open a click-to-chat draft. The
shop replies from the WhatsApp Business app; no WhatsApp API integration is used.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
