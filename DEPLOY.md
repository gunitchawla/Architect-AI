# Deployment Guide for Architecture Generator

This application is built with **Next.js 16**, **Tailwind CSS**, and **React Flow**. It is a static-friendly application (client-side logic mostly), but since it uses Next.js App Router, it's best deployed on a platform that supports Next.js features out of the box.

## Option 1: Vercel (Recommended)
Vercel is the creators of Next.js and offers the smoothest deployment experience.

1.  **Push to GitHub**:
    *   Initialize a git repo if you haven't: `git init && git add . && git commit -m "Initial commit"`
    *   Create a repository on GitHub and push your code.

2.  **Deploy on Vercel**:
    *   Go to [vercel.com](https://vercel.com) and sign up/login.
    *   Click **"Add New..."** -> **"Project"**.
    *   Import your GitHub repository.
    *   **Framework Preset**: It should automatically detect `Next.js`.
    *   **Build Command**: `next build` (default).
    *   **Output Directory**: `.next` (default).
    *   Click **Deploy**.

That's it! Your app will be live in minutes.

## Option 2: Netlify
Netlify is another great option for Next.js apps.

1.  Push your code to GitHub (same as above).
2.  Log in to [netlify.com](https://www.netlify.com/).
3.  Click **"Add new site"** -> **"Import an existing project"**.
4.  Select GitHub and choose your repo.
5.  Netlify should auto-detect the settings.
    *   **Build command**: `npm run build`
    *   **Publish directory**: `.next`
6.  Click **Deploy**.

## Option 3: Docker (Self-Hosting)
If you want to host it on your own VPS (DigitalOcean, AWS EC2, etc.), you can use Docker.

1.  **Create a `Dockerfile`** in the root directory:
    ```dockerfile
    FROM node:18-alpine AS base

    # Install dependencies only when needed
    FROM base AS deps
    WORKDIR /app
    COPY package.json package-lock.json ./
    RUN npm ci

    # Rebuild the source code only when needed
    FROM base AS builder
    WORKDIR /app
    COPY --from=deps /app/node_modules ./node_modules
    COPY . .
    RUN npm run build

    # Production image, copy all the files and run next
    FROM base AS runner
    WORKDIR /app
    ENV NODE_ENV production
    COPY --from=builder /app/public ./public
    COPY --from=builder /app/.next/standalone ./
    COPY --from=builder /app/.next/static ./.next/static

    EXPOSE 3000
    ENV PORT 3000
    CMD ["node", "server.js"]
    ```

2.  **Update `next.config.ts`**:
    You need to enable standalone output for Docker.
    ```typescript
    import type { NextConfig } from "next";

    const nextConfig: NextConfig = {
      output: "standalone",
    };

    export default nextConfig;
    ```

3.  **Build and Run**:
    ```bash
    docker build -t arch-gen .
    docker run -p 3000:3000 arch-gen
    ```

## Environment Variables
Currently, this app is purely client-side logic and doesn't require any secret API keys (like OpenAI keys) to run. If you modify it to use real AI APIs later, make sure to add those keys to your deployment platform's "Environment Variables" section.
