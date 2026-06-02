# Next-Gen Learning Dashboard

A futuristic student dashboard built using Next.js App Router, Supabase, Tailwind CSS, Framer Motion, and Lucide React.

## Features

* Dynamic course data from Supabase
* Server-side data fetching using Next.js Server Components
* Animated course cards with Framer Motion
* Responsive Bento Grid layout
* Loading skeletons
* Error handling# Next-Gen Learning Dashboard

## Overview

This project is a futuristic student dashboard built using Next.js App Router, Supabase, Tailwind CSS, Framer Motion, and Lucide React.

The dashboard displays dynamic course data fetched from Supabase and presents it in a modern Bento Grid layout.

## Tech Stack

* Next.js 16 (App Router)
* TypeScript
* Supabase
* Tailwind CSS
* Framer Motion
* Lucide React
* Vercel

## Features

* Dynamic course data from Supabase
* Server-side data fetching
* Animated course cards
* Responsive Bento Grid layout
* Loading state using loading.tsx
* Error handling using error.tsx
* Animated progress indicators
* Activity tracking widget
* Dark modern UI

## Architecture

The project follows a component-based architecture:

* Sidebar Component
* CourseCard Component
* DashboardGrid Component
* Server-rendered Page Component

Supabase is used as the backend data source for course information.

## Server / Client Component Split

### Server Components

* app/page.tsx

Used for fetching course data securely from Supabase before rendering.

### Client Components

* Sidebar.tsx
* CourseCard.tsx
* DashboardGrid.tsx

These components use Framer Motion and interactive UI features that require client-side rendering.

## Challenges Faced

1. Configuring Supabase integration with Next.js.
2. Implementing responsive Bento Grid layouts.
3. Managing Framer Motion animations while maintaining performance.
4. Deploying the application on Vercel and configuring environment variables.

## Environment Variables

Create a `.env.local` file:

NEXT_PUBLIC_SUPABASE_URL=

NEXT_PUBLIC_SUPABASE_ANON_KEY=

## Local Development

npm install

npm run dev

## Live Demo

https://learning-dashboard-tau-nine.vercel.app/

## GitHub Repository

https://github.com/MSanjana25/next-gen-learning-dashboard

* Dark modern dashboard UI

## Tech Stack

* Next.js 16
* Supabase
* Tailwind CSS
* Framer Motion
* Lucide React
* TypeScript

## Environment Variables

Create a `.env.local` file:

NEXT_PUBLIC_SUPABASE_URL=

NEXT_PUBLIC_SUPABASE_ANON_KEY=

## Run Locally

npm install

npm run dev
