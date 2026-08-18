# Rejoy J. Portfolio

A production-oriented MERN portfolio with public content APIs and a protected admin dashboard.

## Run locally

1. Copy `server/.env.example` to `server/.env`. Generate the password hash with `npm run hash-password --prefix server -- "your-password"` and paste it as `ADMIN_PASSWORD_HASH`.
2. Run `npm install` in the root, `client`, and `server` folders (or use `npm run install:all` after the root install).
3. Seed the initial portfolio content once with `npm run seed --prefix server`.
4. Start both apps with `npm run dev`.
5. Open `http://localhost:5173`. The API runs at `http://localhost:5000`.

Visit `/admin` and sign in with the email/password from your server environment. The seed command creates the profile, services, projects, writing section, and initial notes.

For deployment, build the client with `npm run build`; deploy `client/dist` to static hosting and set `VITE_API_URL` to your deployed API URL. Deploy the Express server with a managed MongoDB connection and `NODE_ENV=production`.
