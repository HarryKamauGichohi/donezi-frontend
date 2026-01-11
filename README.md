# Donezi Frontend

Frontend application for the Donezi appliance rental marketplace built with Next.js and Tailwind CSS.

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **HTTP Client**: Axios
- **Form Handling**: React Hook Form + Zod

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Backend API running (see backend README)

### Installation

1. Install dependencies:
```bash
cd frontend
npm install
```

2. Configure environment variables:
```bash
# Create .env.local file
echo "NEXT_PUBLIC_API_URL=http://localhost:4000/api" > .env.local
echo "NEXT_PUBLIC_MEDIA_URL=http://localhost:4000/uploads" >> .env.local
```

3. Start the development server:
```bash
npm run dev
```

The app will start at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
frontend/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Global styles
│   ├── /auth               # Auth pages
│   ├── /browse             # Browse listings
│   ├── /listing            # Listing details
│   ├── /dashboard          # User dashboard
│   └── /admin              # Admin dashboard
├── components/             # React components
│   ├── /common             # Header, Footer, etc.
│   ├── /forms              # Form components
│   ├── /listings           # Listing components
│   └── /admin              # Admin components
├── lib/                    # Utilities
│   ├── /api                # API client
│   ├── /auth               # Auth context
│   ├── /hooks              # Custom hooks
│   └── /utils              # Helper functions
└── public/                 # Static assets
```

## Color Scheme

- **Primary (Blue)**: Navigation, headers, primary actions
- **Accent (Orange)**: CTAs, sponsored badges, highlights
- **Neutral (Gray)**: Backgrounds, text, borders

## Environment Variables

See `.env.local` for configuration:
- `NEXT_PUBLIC_API_URL` - Backend API base URL
- `NEXT_PUBLIC_MEDIA_URL` - Media files base URL

## License

ISC
