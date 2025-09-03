# Overview

This is a full-stack e-commerce web application built with React frontend and Express.js backend, rebranded as "ZSells" - a gaming services marketplace. The application features a gaming services catalog with shopping cart functionality, payment processing through Stripe, and a modern dark gaming-themed UI built with shadcn/ui components. It supports service browsing, cart management, and secure checkout flows for gaming-related products like cash drops, limited items, and account upgrades.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript running on Vite for development
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Context API for cart state, TanStack Query for server state
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **Forms**: React Hook Form with Zod validation

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Session Storage**: PostgreSQL-backed sessions using connect-pg-simple
- **API Design**: RESTful endpoints with JSON responses
- **Error Handling**: Centralized error middleware with proper HTTP status codes

## Data Storage
- **Primary Database**: PostgreSQL with Neon serverless connection
- **Schema**: Three main entities - users, products, and orders
- **Local Storage**: Cart persistence in browser localStorage
- **Session Storage**: Server-side session management for user state

## Authentication & Authorization
- **User Management**: Email/username-based registration and login
- **Session Handling**: Express sessions with PostgreSQL storage
- **Password Security**: Hashed password storage (implementation pending)
- **Guest Checkout**: Supports anonymous purchases with email collection

## Payment Processing
- **Payment Gateway**: Configured for Cash App integration (Stripe removed)
- **Checkout Flow**: Two-step process with shipping info collection and payment
- **Order Management**: Complete order tracking with status updates
- **Security**: Ready for Cash App payment integration

# External Dependencies

## Payment Services
- **Stripe**: Payment processing with React Stripe.js integration
- **Stripe Elements**: Secure payment form components

## Database & Storage
- **Neon Database**: Serverless PostgreSQL hosting
- **Drizzle Kit**: Database migrations and schema management

## UI & Styling
- **Radix UI**: Headless component primitives for accessibility
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography

## Development & Build
- **Vite**: Frontend build tool and development server
- **TypeScript**: Type safety across frontend and backend
- **ESBuild**: Backend bundling for production deployment
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

## Data Fetching & Validation
- **TanStack Query**: Server state management and caching
- **Zod**: Runtime type validation for forms and API data
- **React Hook Form**: Form state management and validation

## Utilities & Helpers
- **Class Variance Authority**: Component variant styling
- **clsx & tailwind-merge**: Conditional CSS class utilities
- **Date-fns**: Date manipulation and formatting