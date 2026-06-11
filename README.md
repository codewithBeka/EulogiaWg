This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

src/
│
├── app/                      # Next.js App Router
│   ├── (public)/             # Publicly accessible routes
│   │   ├── layout.tsx
│   │   ├── page.tsx          # Landing page
│   │   ├── projects/
│   │   │   ├── page.tsx      # List of projects
│   │   │   └── [slug]/
│   │   │       ├── page.tsx  # Single project detail
│   │   │       └── comments/route.ts  # POST comment API
│   │   ├── blog/
│   │   │   ├── page.tsx      # Blog list
│   │   │   └── [slug]/
│   │   │       ├── page.tsx  # Single blog detail
│   │   │       └── comments/route.ts  # POST comment API
│   │   ├── about/
│   │   │   └── page.tsx
│   │   └── contact/
│   │       └── page.tsx
│   │
│   ├── (auth)/               # Authentication routes
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── register/
│   │   │   └── page.tsx
│   │   └── forgot-password/
│   │       └── page.tsx
│   │
│   ├── (user)/               # Authenticated user routes
│   │   ├── layout.tsx
│   │   ├── profile/
│   │   │   ├── page.tsx      # View profile
│   │   │   └── edit/
│   │   │       └── page.tsx  # Edit profile info
│   │
│   ├── (admin)/              # Admin-only section
│   │   ├── layout.tsx
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── projects/
│   │   │   ├── page.tsx      # Manage projects
│   │   │   └── new/
│   │   │       └── page.tsx
│   │   ├── blog/
│   │   │   ├── page.tsx      # Manage blog posts
│   │   │   └── new/
│   │   │       └── page.tsx
│   │   └── users/
│   │       └── page.tsx      # Manage users
│   │
│   ├── api/                  # API routes
│   │   ├── auth/[...betterauth]/route.ts  # Better Auth handler
│   │   ├── comments/
│   │   │   └── route.ts      # General comment handling
│   │   ├── profile/
│   │   │   └── route.ts      # Update user profile
│   │   └── admin/
│   │       ├── projects/
│   │       │   └── route.ts  # Admin CRUD
│   │       └── blog/
│   │           └── route.ts
│   │
│   └── layout.tsx            # Global layout (navbar/footer)
│
├── components/               # Reusable UI components
│   ├── ui/                   # Buttons, Inputs, Modals, etc.
│   ├── sections/             # Hero, AboutSection, ContactSection, etc.
│   ├── blog/
│   ├── projects/
│   ├── comments/
│   └── dashboard/
│
├── hooks/                    # Custom React hooks (useAuth, useComment, etc.)
│
├── lib/                      # Utilities and core logic
│   ├── auth.ts               # Better Auth config
│   ├── prisma.ts             # Prisma client instance
│   ├── utils.ts              # General utilities
│   ├── validation.ts         # Zod schemas for validation
│   └── roles.ts              # Role-based access helpers
│
├── prisma/
│   └── schema.prisma         # Database schema
│
├── styles/
│   ├── globals.css
│   └── theme.css
│
├── public/
│   ├── images/
│   ├── icons/
│   └── favicon.ico
│
├── middleware.ts             # Protect user/admin routes
├── env.mjs                   # Typed env loader (optional)
├── package.json
└── tsconfig.json
