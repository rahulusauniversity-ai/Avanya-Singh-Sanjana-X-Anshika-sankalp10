# Psychare - Psychology & Counseling Website

## Overview

Psychare is a professional psychology and counseling website built for a mental health therapist (Avanya Singh). The application provides information about therapy services, allows clients to book appointments, read blog posts about mental health topics, and contact the practice. It's a full-stack web application with a React frontend and Express backend, using PostgreSQL for data persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style variant)
- **Animations**: Framer Motion for page transitions and UI animations
- **Build Tool**: Vite with custom plugins for Replit integration

The frontend follows a page-based architecture with shared layout components (Header, Footer). Pages include Home, About, Services, Service Detail, Pricing/Packages, Blog, Contact, and Book appointment.

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful endpoints under `/api` prefix
- **Database ORM**: Drizzle ORM with PostgreSQL
- **Validation**: Zod schemas with drizzle-zod integration

The server uses a storage abstraction layer (`IStorage` interface) implemented by `DatabaseStorage` class, making it easier to swap data sources if needed.

### Data Storage
- **Database**: PostgreSQL (required via DATABASE_URL environment variable)
- **Schema Location**: `shared/schema.ts` - shared between frontend and backend
- **Migrations**: Drizzle Kit with migrations output to `./migrations`

Database tables:
- `users` - User authentication (id, username, password)
- `appointments` - Client booking requests (service type, date/time, contact info, status)
- `blogPosts` - Mental health articles (title, slug, content, category, author)
- `contactSubmissions` - Contact form submissions

### API Routes
- `POST /api/appointments` - Create new appointment
- `GET /api/appointments` - List all appointments
- `GET /api/appointments/:id` - Get single appointment
- `POST /api/contact` - Submit contact form
- Blog and contact submission management endpoints

### Development vs Production
- Development: Vite dev server with HMR, hot module replacement via custom vite plugin
- Production: Bundled with esbuild for server, Vite for client, served as static files

## External Dependencies

### UI Component Libraries
- **shadcn/ui**: Complete component library built on Radix UI primitives
- **Radix UI**: Headless accessible components (dialog, dropdown, tabs, etc.)
- **Lucide React**: Icon library

### Database & ORM
- **PostgreSQL**: Primary database (requires DATABASE_URL environment variable)
- **Drizzle ORM**: Type-safe database queries
- **connect-pg-simple**: PostgreSQL session store (available but not currently active)

### Form & Validation
- **Zod**: Schema validation
- **React Hook Form**: Form state management (resolvers installed)
- **drizzle-zod**: Generate Zod schemas from Drizzle tables

### Build & Development
- **Vite**: Frontend build tool with React plugin
- **esbuild**: Server bundling for production
- **TSX**: TypeScript execution for development

### Replit-Specific Plugins
- `@replit/vite-plugin-runtime-error-modal`: Error overlay in development
- `@replit/vite-plugin-cartographer`: Development tooling
- `@replit/vite-plugin-dev-banner`: Development indicator
- Custom `vite-plugin-meta-images`: OpenGraph image URL handling for Replit deployments