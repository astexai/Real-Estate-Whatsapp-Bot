# Real Estate WhatsApp Bot Backend (Next.js App Router)

Production-ready backend for a **Real Estate AI Automation Platform** with:
- WhatsApp AI chatbot for property inquiries
- Lead CRM APIs
- Admin authentication and dashboard analytics
- Property and media management with Cloudinary

## Stack
- Next.js (App Router, JavaScript)
- MongoDB Atlas + Mongoose
- OpenAI API
- WhatsApp Cloud API
- JWT + bcrypt
- Multer config + Cloudinary uploads

## Environment
Copy `.env.example` to `.env` and set values:

```bash
cp .env.example .env
```

## Scripts
```bash
npm run dev
npm run build
npm run start
```

## Architecture

```txt
src/
  app/api/
    auth/login
    auth/register
    leads
    leads/[id]
    properties
    properties/[id]
    upload/image
    upload/video
    upload/brochure
    dashboard/stats
    webhooks/whatsapp
  config/
  controllers/
  lib/
  middleware/
  models/
  services/
  utils/
```

## Key Features

### WhatsApp Chatbot Webhook
- `POST /api/webhooks/whatsapp`
  - receives incoming message
  - parses intent using OpenAI
  - upserts lead + conversation
  - finds matching properties
  - responds to user on WhatsApp with AI reply + property bundles

- `GET /api/webhooks/whatsapp`
  - webhook verification for Meta callback

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Leads CRM
- `GET /api/leads` (pagination + filters)
- `POST /api/leads`
- `GET /api/leads/:id`
- `PUT /api/leads/:id`
- `DELETE /api/leads/:id`

Filters supported on list:
- `city`
- `leadStatus`
- `preferredBHK`
- `search`
- `page`
- `limit`

### Property APIs
- `GET /api/properties`
- `POST /api/properties`
- `PUT /api/properties/:id`
- `DELETE /api/properties/:id`

### Upload APIs
- `POST /api/upload/image`
- `POST /api/upload/video`
- `POST /api/upload/brochure`

### Dashboard API
- `GET /api/dashboard/stats`
  - total leads
  - leads by city
  - leads by interest level
  - leads by BHK
  - recent inquiries
  - conversion rate

## Security & Reliability
- JWT-protected admin APIs
- request-level rate limiting (in-memory)
- standardized API responses
- centralized error handling wrapper
- request logging utility
- pagination and indexed schemas

## Notes
- Upload endpoints use `request.formData()` and Cloudinary upload streams.
- `multer` memory storage config is included in `src/lib/multer.js` for extensibility.
