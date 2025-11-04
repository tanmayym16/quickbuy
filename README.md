# QuickBuy - Simplified eCommerce Platform

Welcome to QuickBuy, a simplified eCommerce application built with Next.js, demonstrating a modern web stack including RESTful APIs, authentication, caching, and a reactive frontend.

This project was built to satisfy the requirements of a full-stack development test, showcasing proficiency in backend and frontend development.

## Features

- **User Authentication**: Secure login system using JWT.
- **Product Catalog**: Browse a list of products with pagination.
- **Product Details**: View detailed information for each product.
- **Shopping Cart**: Add/remove items, update quantities, and view cart summary using local state.
- **Order Placement**: Authenticated users can place orders from their cart.
- **Admin Capabilities**:
  - Add new vendors.
  - Add new products.
- **Caching**: Product data is cached using a Redis-like in-memory cache to improve performance.

## Tech Stack

- **Frontend**: Next.js (React) with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui components
- **Backend**: Next.js API Routes
- **ORM**: Prisma (schema provided, uses mock data in this demo)
- **Database**: PostgreSQL (intended, mocked for demonstration)
- **Caching**: Redis (mocked for demonstration)
- **Authentication**: JWT

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd quickbuy
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env.local` file in the root directory and add the following, replacing the placeholder with a real database URL if you connect to a real PostgreSQL instance:
    ```
    # A secure secret for JWT signing
    JWT_SECRET_KEY=your-super-secret-jwt-key

    # Example PostgreSQL URL for Prisma
    DATABASE_URL="postgresql://user:password@localhost:5432/quickbuy?schema=public"
    ```
    *Note: The current implementation uses mock data and a mock cache, so a database connection is not strictly required to run the demo.*

4.  **Generate Prisma Client:**
    (Even with mock data, this step ensures types are generated correctly from the schema)
    ```bash
    npx prisma generate
    ```

5.  **Run the development server:**
    ```bash
    npm run dev
    ```

The application will be available at `http://localhost:9002`.

## API Endpoints

The backend is served via Next.js API routes under `/api`.

| Route             | Method | Description                                  | Auth Required | Admin Only |
| ----------------- | ------ | -------------------------------------------- | ------------- | ---------- |
| `/api/login`      | `POST` | User login, returns a JWT.                   | No            | No         |
| `/api/products`   | `GET`  | List all products (supports `page` & `limit`). | No            | No         |
| `/api/products/:id` | `GET`  | Get a single product by its ID.              | No            | No         |
| `/api/products`   | `POST` | Create a new product.                        | Yes           | Yes        |
| `/api/vendor/add` | `POST` | Add a new vendor.                            | Yes           | Yes        |
| `/api/orders`     | `POST` | Place a new order from the user's cart.      | Yes           | No         |

### Example Users for Login

-   **Admin**: `admin@example.com` / `password`
-   **Customer**: `customer@example.com` / `password`

## Project Structure

-   `src/app/`: Main application routes (App Router).
-   `src/app/api/`: Backend API endpoints.
-   `src/components/`: Reusable React components.
-   `src/context/`: React context for auth and cart state.
-   `src/lib/`: Shared utilities, mock data, auth logic.
-   `prisma/`: Prisma schema definition.
