# SaaS Subscription API

A backend subscription system built with Node.js, Express, PostgreSQL, Prisma and Stripe.

It supports user authentication, subscription plans, Stripe Checkout payments and Stripe webhooks for synchronizing subscription status.

## Demo

[Watch the Demo Video](youtu.be/IsI5XcU9d-g)

## Features

- JWT authentication
- User registration and login
- Free and Pro subscription plans
- PostgreSQL database
- Prisma ORM
- Stripe Checkout integration
- Stripe subscription payments
- Stripe webhook handling
- Protected subscription routes
- Zod request validation
- Centralized error handling
- REST API architecture

## Tech Stack

- TypeScript
- Node.js
- Express.js
- PostgreSQL
- Prisma
- Stripe
- JWT
- Zod
- Git & GitHub

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Login and receive JWT |

### Plans

| Method | Endpoint | Description |
|---|---|---|
| GET | `/plans` | Get available plans |
| POST | `/plans` | Create Free plan |
| POST | `/plans/pro` | Create Pro plan |

### Subscriptions

| Method | Endpoint | Description |
|---|---|---|
| POST | `/subscriptions` | Subscribe to a plan |

`/subscriptions` requires JWT authentication.

### Stripe Webhook

| Method | Endpoint | Description |
|---|---|---|
| POST | `/webhooks/stripe` | Receive Stripe subscription events |

## Subscription Flow

### Free Plan

1. User registers and logs in.
2. User sends a request to `/subscriptions`.
3. The API verifies the selected plan.
4. If the plan is free, the subscription is created directly in PostgreSQL.

### Pro Plan

1. User sends a request to `/subscriptions`.
2. The API verifies the Pro plan.
3. A Stripe Checkout Session is created.
4. The user is redirected to Stripe Checkout.
5. Stripe processes the payment.
6. Stripe sends a `checkout.session.completed` webhook.
7. The webhook verifies the Stripe signature.
8. The subscription is created or updated in PostgreSQL.

## Project Structure

```text
src/
├── controllers/
├── routes/
├── middleware/
├── lib/
├── validators/
└── server.ts
```

## Environment Variables

Create a `.env` file:

```env
DATABASE_URL=
JWT_SECRET=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PRICE_ID=
```

## Local Setup

Clone the repository:

```bash
git clone <repository-url>
cd <project-folder>
```

Install dependencies:

```bash
npm install
```

Configure your environment variables in `.env`.

Generate the Prisma client:

```bash
npx prisma generate
```

Push the database schema:

```bash
npx prisma db push
```

Start the development server:

```bash
npm run dev
```

## Stripe

The Pro plan uses Stripe recurring billing.

The application stores the Stripe Price ID with the Pro plan and uses Stripe Checkout to create the subscription payment session.

Stripe webhook metadata is used to associate the Stripe checkout session with the application's user and plan.

## What I Learned

- Building REST APIs with Express
- JWT authentication and protected routes
- PostgreSQL database design
- Prisma ORM and relational data
- Stripe Checkout integration
- Stripe webhook processing
- Middleware architecture
- Request validation with Zod
- Handling asynchronous payment events
- Deploying backend APIs

## Author

**Tarun**

- GitHub: https://github.com/Tarunksm
- LinkedIn: https://www.linkedin.com/in/tarunksm07
```
