# Outpro India Corporate Platform

Premium, responsive, sales-driven corporate profile website with full-stack lead generation.

## Stack

- Frontend: Next.js + React + Tailwind CSS
- Backend: Node.js + Express
- Database: MongoDB (Mongoose)
- Deployment: Vercel / Netlify ready

## Highlights

- Modern corporate UI with conversion-focused CTAs
- Full site structure: Home, About, Services, Service Detail, Portfolio, Case Study Detail, Testimonials, Contact
- Lead generation forms wired to backend APIs
- Newsletter signup endpoint
- Security and performance middleware (`helmet`, `compression`, `rate-limit`, `cors`)
- SEO metadata + `sitemap.xml` + `robots.txt`
- Responsive layouts for mobile, tablet, and desktop
- GA4 + Google Search Console ready
- Optional integrations: Tawk.to/Crisp chat, HubSpot/Zoho CRM, Mailchimp
- MongoDB admin management APIs with secure access
- Next.js admin dashboard at `/admin` for lead/subscriber management

## Project Structure

```txt
frontend/   Next.js app (UI, pages, SEO, forms)
backend/    Express API + MongoDB models/routes
```

## Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
NEXT_PUBLIC_API_URL=http://localhost:5000/api
MONGODB_URI=mongodb://127.0.0.1:27017/outproindia
PORT=5000
ALLOWED_ORIGIN=http://localhost:3000
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=your_google_site_verification_token
NEXT_PUBLIC_CHAT_PROVIDER=
NEXT_PUBLIC_TAWK_TO_PROPERTY_ID=
NEXT_PUBLIC_TAWK_TO_WIDGET_ID=
NEXT_PUBLIC_CRISP_WEBSITE_ID=
HUBSPOT_ACCESS_TOKEN=
ZOHO_WEBHOOK_URL=
MAILCHIMP_API_KEY=
MAILCHIMP_AUDIENCE_ID=
ADMIN_API_KEY=change_this_admin_api_key
```

### Integration Notes

- GA4: set `NEXT_PUBLIC_GA_MEASUREMENT_ID` to start tracking page views.
- Search Console: set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` for automatic verification meta tag.
- Live chat (optional):
  - Use `NEXT_PUBLIC_CHAT_PROVIDER=tawk` with `NEXT_PUBLIC_TAWK_TO_PROPERTY_ID` + `NEXT_PUBLIC_TAWK_TO_WIDGET_ID`, or
  - Use `NEXT_PUBLIC_CHAT_PROVIDER=crisp` with `NEXT_PUBLIC_CRISP_WEBSITE_ID`.
- HubSpot (optional): set `HUBSPOT_ACCESS_TOKEN` to push contact leads.
- Zoho (optional): set `ZOHO_WEBHOOK_URL` to receive lead/newsletter payloads.
- Mailchimp (optional): set `MAILCHIMP_API_KEY` + `MAILCHIMP_AUDIENCE_ID` to subscribe newsletter emails.
- MongoDB admin APIs: set `ADMIN_API_KEY` and send it in `x-admin-key` header.

### MongoDB Management APIs

- `GET /api/admin/db/status` -> DB connection state + collection counts.
- `GET /api/admin/leads?page=1&limit=10&search=` -> paginated/searchable lead records.
- `GET /api/admin/subscribers?page=1&limit=20&search=` -> paginated/searchable newsletter records.

### Admin Dashboard (Frontend)

- Open `/admin` in the frontend app.
- Enter `ADMIN_API_KEY` (sent via `x-admin-key` header).
- View DB status, search/paginate leads, and search/paginate subscribers.

## Local Development

```bash
npm install
npm run dev
```

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`

## Deployment

- Deploy `frontend` to Vercel or Netlify.
- Deploy `backend` to Vercel (serverless adapter included) or any Node host.
- Set production environment variables for both deployments.

## Performance Notes

- Optimized Next.js image usage (`next/image`)
- Compressed backend responses
- Fast static pre-rendering for service/case-study detail pages via `generateStaticParams`
- Minimal client-side JavaScript where possible
