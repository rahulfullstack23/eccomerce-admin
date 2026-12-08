# FurniNest Admin Dashboard
Separate React/Vite admin repository. Firebase REST API only; no Firebase SDK or custom claims.

## Run locally
1. Extract ZIP and open furninest-admin in VS Code.
2. Run `npm install`, then `npm run dev`. Open the URL shown in terminal.
3. `.env` is preconfigured with the Firebase web configuration (not a private key).
4. Enable Email/Password in Firebase Authentication. Verify your intended admin UID has Boolean true at `/admins/<uid>` in Realtime Database.
5. Review and publish `database.rules.example.json` in Realtime Database Rules. It supports both Order Placed (existing user archive) and placed on creation. Do not import it into Data. Revoke any previously exposed service account key.
6. Sign in with your existing admin email and password. Sessions expire after one hour; sign in again. Refreshing the browser also requires sign-in.

## Features
Dashboard counts, product search, create/edit/delete products, category dropdown, stock derived from quantity, category creation, order list and status updates. Add product and edit product share one form on Products page. Images use URLs. Order statuses written in title case to match the earlier user project archive. Verify your deployed user app uses the same schema.

## Limitations
Demo rules restrict access but do not validate trusted prices or automatically deduct stock on checkout. Do not use for production without stronger server-side validation. No live Firebase login or deployment tested.

## Git and Vercel
Create a separate repository. Make meaningful commits for setup, auth, products, categories and orders as you review/test each module. Do not commit .env or private keys. On Vercel select Vite, set environment variables from .env.example using your actual values, deploy and test. SPA rewrite included.
