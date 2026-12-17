# Oskar Henze – Artist Website & E-commerce

A fullstack web application developed for artist Oskar Henze.

The project aims to create a digital platform where visitors can explore the artist's work, learn about his artistic practice and purchase available artwork.

The application is built with a modern web development stack, with a focus on frontend development, backend architecture, database management and third-party API integrations.

## Project Goals

The goal is to develop a complete web application rather than a static portfolio website.

Key objectives include:

- Presenting artwork and information about the artist.
- Building a dynamic product catalogue.
- Developing an administration interface for managing products.
- Implementing shopping cart functionality.
- Integrating secure online payments.
- Managing orders and customer purchases.
- Creating a responsive and user-friendly experience.

## Tech Stack

### Frontend

- Next.js
- React
- TypeScript
- CSS Modules

### Backend & Data

- Strapi
- REST API
- SQL Database

### External Services

- Cloudinary – Image management and storage.
- Stripe – Payment processing and checkout.

### Development Tools

- Git
- GitHub
- Visual Studio Code

## Architecture

The application uses a separated frontend and backend architecture.

```text
              Customer
                 |
                 v
          Next.js Frontend
                 |
          REST API Requests
                 |
                 v
           Strapi Backend
                 |
                 v
              Database

External Integrations:
   - Cloudinary (Images)
   - Stripe (Payments)
```

Stripe will handle payment processing, while the backend manages orders and payment status through Stripe Webhooks.

## Planned Features

### Website

- Artist presentation and biography.
- Artwork and product catalogue.
- Individual product pages.
- Responsive design.

### E-commerce

- Shopping cart.
- Checkout process.
- Stripe payment integration.
- Order management.
- Payment status verification.

### Administration

- Product creation and editing.
- Product deletion.
- Image management.
- Order overview.

## Project Structure

```text
oskar-henze-website/
│
├── backend/
│
├── public/
│   └── images/
│
├── src/
│   ├── app/
│   ├── components/
│   │   ├── home/
│   │   ├── layout/
│   │   ├── products/
│   │   └── ui/
│   │
│   ├── context/
│   ├── services/
│   └── types/
│
├── .env.local
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project:

```bash
cd oskar-henze-website
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the project root and configure the required environment variables.

These may include API configuration, backend connection details and external service credentials.

Never commit secret keys, passwords or environment files to GitHub.

### Run Development Server

```bash
npm run dev
```

Open the application at:

http://localhost:3000

## Development Status

The project is under active development.

The initial focus is on building the website and establishing the frontend/backend architecture. E-commerce functionality, including Stripe integration and order management, is part of the planned development.

## Learning Objectives

This project is also an opportunity to develop practical fullstack development skills, including:

- Building applications with Next.js and React.
- Developing and consuming REST APIs.
- Working with databases and backend systems.
- Managing application state.
- Integrating third-party services.
- Implementing authentication and authorization.
- Handling payments and webhooks.
- Building scalable and maintainable application architecture.

---

Developed for artist Oskar Henze.
