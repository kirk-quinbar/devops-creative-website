# DevOps Creative (`devopscreative.com`)

One-page marketing website for **DevOps Creative**, built with React, TypeScript, Vite, and Material Design 3 tokens, configured for Firebase Hosting.

## Services Highlighted
- **Facebook & Google Ads** — Full-funnel Meta & Google paid acquisition
- **Google Analytics Setup** — GA4, Google Tag Manager, Conversion API & Looker Studio
- **Website Creation** — Fast, responsive React websites hosted on Firebase

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Deploy to Firebase Hosting

1. Log in and select your Firebase project:
   ```bash
   npx -y firebase-tools@latest login
   npx -y firebase-tools@latest use --add
   ```
2. Build and deploy:
   ```bash
   npm run build
   npx -y firebase-tools@latest deploy --only hosting
   ```
3. Connect custom domain `devopscreative.com` in the Firebase Console under **Hosting > Add custom domain**.
