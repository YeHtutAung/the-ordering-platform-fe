# Pre-order Platform (Frontend)

Multi-tenant pre-order storefront + admin portal built with React, TypeScript, Vite, React Router, Ant Design, and OIDC PKCE.

## Requirements

- Node.js 18+
- Running backend API
- IAS (issuer/authority) for hosted login

## Environment

Create a `.env.local` file in the project root:

```
VITE_API_BASE_URL=http://localhost:8081
VITE_IAS_AUTHORITY=http://localhost:9000
VITE_OIDC_CLIENT_ID=preorder-web
```

## Local development

```
npm install
npm run dev
```

The UI runs at `http://localhost:3000`.

## IAS client setup (OIDC)

Configure your IAS client with:
- `client_id`: `preorder-web`
- `redirect_uri`: `http://localhost:3000/callback`
- Grant type: Authorization Code + PKCE

## Routing

Public storefront:
- `/t/:tenantSlug`
- `/t/:tenantSlug/p/:productSlug`
- `/t/:tenantSlug/checkout/:productSlug`
- `/t/:tenantSlug/check-order`

Admin portal:
- `/app`
- `/app/:tenantSlug/products`
- `/app/:tenantSlug/orders`
- `/callback`

## Notes

- The dev server proxies `/api` to `VITE_API_BASE_URL` to avoid CORS issues.
- Admin routes require IAS hosted login via Authorization Code + PKCE.
- Order status lookups intentionally avoid exposing PII (only customer name is optional).

## Suggested test flow

1. Visit `/t/demo` to view storefront.
2. Pre-order a product and copy the order code.
3. Use `/t/demo/check-order` to confirm status.
4. Visit `/app` to sign in and manage orders.
