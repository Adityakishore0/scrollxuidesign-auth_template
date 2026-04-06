<div align="center">
  <img alt="ScrollX UI Auth Template" src="public/ogimage.png" width="90%">
</div>

# ScrollX UI Auth Template [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/git/external?repository-url=https%3A%2F%2Fgithub.com%2FAdityakishore0%2Fscrollxuidesign-auth_template)

A production-ready fullstack authentication system built with Next.js 16, Tailwind CSS v4, TypeScript, and ScrollX UI components.

## Features

- Built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4
- ScrollX UI components and blocks integrated
- Dark mode support via `next-themes` and ScrollX UI's `ThemeSwitch`
- Animations powered by Motion
- Syntax highlighting with `rehype-pretty-code` and Shiki
- Email/password signup with OTP verification
- Google OAuth 2.0 with automatic account linking
- Secure password reset flow
- Protected dashboard with middleware routes
- HTTP-only cookies with JWT authentication
- Rate limiting & input validation
- Responsive for all devices
- Optimized for Next.js and Vercel

## Getting Started

1. Clone this repository:

   ```bash
   git clone https://github.com/Adityakishore0/scrollxuidesign-auth_template.git
   ```

2. Move into the directory:

   ```bash
   cd scrollxuidesign-auth_template
   ```

3. Install dependencies:

   ```bash
   pnpm install
   ```

4. Create `.env.local` in root directory for development mode:

   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
   DB_NAME=your_db_name
   COLLECTION_NAME=your_collection_name
   JWT_SECRET=your_very_long_secret_key_here
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_specific_password
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

5. Start the dev server:

   ```bash
   pnpm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) to get started.


## Adding ScrollX UI Components

Install any component via the shadcn CLI:

```bash
npx shadcn@latest add https://scrollxui.dev/registry/[component].json
```

Or using the namespaced registry:

```bash
npx shadcn@latest add @scrollxui/[component]
```

Browse all 139+ components and 27+ blocks at [scrollxui.dev](https://scrollxui.dev).

## License

Licensed under the [MIT license](./LICENSE.md).