# turbo-example

## Enabling Corepack and Yarn v4

This project uses Yarn v4, managed by Corepack (included with Node.js 16.10+). If you haven't already, enable Corepack and activate Yarn v4:

```sh
corepack enable
yarn set version stable
```

If you see warnings about Corepack, you may need to restart your terminal or use `npx yarn` or `corepack yarn` instead of just `yarn` (I've used the latter in the examples below).

---

## How to Get Started

This monorepo contains three Next.js apps managed with Yarn v4 workspaces and Turborepo:
- **web**: The main app (host)
- **header**: Microfrontend for the header
- **footer**: Microfrontend for the footer

### Prerequisites
- Node.js 18+ (with Corepack enabled)
- Yarn v4 (managed by Corepack)

### Install dependencies
```sh
corepack yarn install
```

### Run all apps concurrently
You can run all three apps in separate terminals, or use a tool like `concurrently` or `npm-run-all` if you want a single command. Here’s how to run them manually:

**Terminal 1:**
```sh
PORT=3001 corepack  yarn workspace header dev
```
**Terminal 2:**
```sh
PORT=3002 corepack yarn workspace footer dev
```
**Terminal 3:**
```sh
PORT=3003 corepack yarn workspace web dev
```

### What to expect
- Visit [http://localhost:3003](http://localhost:3003) in your browser.
- The main web app will SSR fetch and display the header and footer microfrontends from [http://localhost:3001/api/header](http://localhost:3001/api/header) and [http://localhost:3002/api/footer](http://localhost:3002/api/footer).
- You should see:
  - A header at the top (from the header app)
  - The main app content in the middle
  - A footer at the bottom (from the footer app)
- If you change the header or footer microfrontend code, refresh the main app to see updates.

### Troubleshooting
- If you see errors about missing ports or failed fetches, make sure all three apps are running.
- If you see duplicate `<html>` or `<body>` tags, ensure you are fetching the fragment API endpoints, not the root page.

---

For more details, see the code in each app’s directory.
