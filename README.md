<p align="center">
  <a href="https://paynexera.netlify.app/about">
    <img src="https://paynexera.netlify.app/brand-mark.png" alt="PayNexera logo" width="96">
  </a>
</p>

<h1 align="center">PayNexera — Frontend</h1>
<p align="center">UPI checkout, payment orders, receipt reconciliation and developer integrations.</p>
<p align="center">
  <a href="https://paynexera.netlify.app/">Website</a> ·
  <a href="https://paynexera.netlify.app/about">About</a> ·
  <a href="https://paynexera.netlify.app/developers.html">API Documentation</a> ·
  <a href="https://github.com/dev-rajan882/paynexera_vercal-backend">Backend</a>
</p>

## About PayNexera

PayNexera (Pay Nexera) helps merchants manage UPI payment orders and integrate hosted checkout into websites and mobile applications. This repository contains the web interface for the merchant workspace, checkout, sign-in and public information pages.

Payment receipt reconciliation matches eligible email notifications to payment orders. It is not independent bank settlement verification. PayNexera does not hold or settle customer funds.

## Features

- Merchant sign-in with Google through Firebase Authentication.
- Merchant dashboard for payment orders, requests and transaction records.
- UPI QR checkout and payment links.
- Application settings and developer integration tools.
- Optional Gmail-based receipt reconciliation with separate authorization.
- Webhook configuration for integrated merchant applications.
- Public About, developer documentation, privacy and terms pages.

## Technology stack

- HTML, CSS and JavaScript
- Firebase Authentication
- Netlify — frontend hosting
- PayNexera Backend — payment-order and integration API hosted on Vercel

## Repository structure

| File | Purpose |
| --- | --- |
| `index.html` | Merchant workspace |
| `app.js` | Dashboard application logic |
| `style.css` | UI styling |
| `login.html`, `login.js` | Merchant authentication |
| `checkout.html`, `checkout.js` | Hosted checkout |
| `about.html` | Public product information |
| `developers.html` | Developer integration guide |
| `privacy.html`, `terms.html` | Privacy and terms |
| `robots.txt`, `sitemap.xml` | Search engine discovery |
| `brand-mark.png`, `social-preview.jpg` | Brand and social assets |
| `_headers`, `_redirects` | Netlify configuration |

## Local development

Clone the repository:

```bash
git clone https://github.com/dev-rajan882/paynexera-frontend.git
cd paynexera-frontend
```

With Python 3 installed, serve the static files for a basic local preview:

```bash
python -m http.server 3000
```

Open [http://localhost:3000](http://localhost:3000). This simple server does not emulate Netlify redirects or production headers. Full authentication and payment workflows require the correct Firebase authorized domains, API configuration and a working backend. Use a test environment rather than production payment credentials.

## Deployment

The production frontend is hosted on Netlify. Connect the frontend repository and deploy its static site files. Preserve the project's existing redirect and header configuration. Configure any required Firebase authorized domains and backend CORS allowlists before switching domains.

## Developer integration and security

See the [official API integration guide](https://paynexera.netlify.app/developers.html) for the supported order creation and checkout flow.

- Keep application API keys, Gmail OAuth tokens and Firebase service-account credentials on trusted servers.
- Verify signed webhook callbacks and independently check order status server-side.
- Do not treat a browser redirect, payment screenshot or email alone as sufficient proof of settlement.
- Make crediting or fulfillment idempotent to prevent duplicate processing.
- Never commit production credentials to this public repository.

## Official links

- Website: https://paynexera.netlify.app/
- About: https://paynexera.netlify.app/about
- API documentation: https://paynexera.netlify.app/developers.html
- Privacy Policy: https://paynexera.netlify.app/privacy
- Terms of Service: https://paynexera.netlify.app/terms
- Contact: [paynexera@gmail.com](mailto:paynexera@gmail.com)

---

Maintained by [dev-rajan882](https://github.com/dev-rajan882) · PayNexera
