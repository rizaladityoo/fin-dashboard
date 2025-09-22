# Financial Management Dashboard

A comprehensive financial management application built with Next.js, Drizzle ORM, and PostgreSQL. This application helps companies track and manage expenses, income, assets, and investments in one integrated platform.

## Features

### 1. Main Dashboard
- Overview of cash flow, net worth, profit/loss
- Interactive charts & visualizations
- Notifications & financial reminders

### 2. Expense Management
- Categorization (operational, salaries, utilities, etc.)
- Receipt/document uploads
- Budget vs. actual tracking
- Approval workflow for large expenses

### 3. Income Management
- Invoice & client payment tracking
- Income categorization
- Revenue forecasting
- Payment system integration (future)

### 4. Asset Management
- Asset catalog (properties, vehicles, equipment)
- Value & depreciation tracking
- Maintenance/insurance management
- Asset transaction history

### 5. Investment Management
- Company portfolio tracking
- ROI analysis & performance monitoring
- Rebalancing alerts
- Market data integration (future)

### 6. Reporting & Analytics
- Financial reports (monthly, quarterly, annual)
- Custom report builder
- Export to PDF/Excel
- Tax preparation support

## Tech Stack

- **Frontend**: Next.js (App Router)
- **Styling**: Tailwind CSS + shadcn/ui components
- **Backend**: Next.js API Routes
- **ORM**: Drizzle ORM
- **Database**: PostgreSQL
- **Authentication**: Better Auth (JWT/OAuth support)
- **Validation**: Zod
- **Containerization**: Docker + Docker Compose

## Prerequisites

- Node.js 18+
- PostgreSQL
- Docker (optional, for containerized development)

## Getting Started

1. Clone the repository:
```bash
git clone <repository-url>
cd fin-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. Set up the database:
```bash
# Start PostgreSQL with Docker
npm run db:dev

# Generate database schema
npm run db:generate

# Push schema to database
npm run db:push
```

5. Start the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
fin-dashboard/
├── app/                 # Next.js app router pages
│   ├── api/             # API routes
│   ├── dashboard/       # Dashboard pages
│   └── ...
├── components/          # React components
├── db/                  # Database schema and connection
│   └── schema/          # Drizzle ORM schema files
├── lib/                 # Utility functions and libraries
└── public/              # Static assets
```

## Database Schema

The application uses Drizzle ORM with the following main tables:

- `user` - Authentication and user management
- `transaction` - Income and expense transactions
- `category` - Transaction categories
- `asset` - Company assets with depreciation tracking
- `investment` - Investment portfolio tracking
- `budget` - Budget planning and tracking
- `document` - Uploaded receipts and documents

## API Routes

All API routes are protected and require authentication:

- `GET /api/dashboard` - Dashboard summary data
- `GET /api/transactions` - List transactions
- `POST /api/transactions` - Create transaction
- `PUT /api/transactions` - Update transaction
- `DELETE /api/transactions` - Delete transaction
- `GET /api/categories` - List categories
- `POST /api/categories` - Create category
- `PUT /api/categories` - Update category
- `DELETE /api/categories` - Delete category
- `GET /api/assets` - List assets
- `POST /api/assets` - Create asset
- `PUT /api/assets` - Update asset
- `DELETE /api/assets` - Delete asset
- `GET /api/investments` - List investments
- `POST /api/investments` - Create investment
- `PUT /api/investments` - Update investment
- `DELETE /api/investments` - Delete investment

## Authentication & Authorization

The application uses Better Auth for authentication with role-based access control:

- **Admin**: Full access to all features
- **Finance**: Can manage transactions, assets, and investments
- **Auditor**: Read-only access to financial data

## Validation

All data is validated using Zod both on the client and server side with centralized validation schemas in `lib/validation.ts`.

## Deployment

### With Docker

```bash
# Build the Docker image
npm run docker:build

# Start all services
npm run docker:up

# View logs
npm run docker:logs

# Stop services
npm run docker:down
```

### Manual Deployment

1. Set up a PostgreSQL database
2. Configure environment variables
3. Build the application:
```bash
npm run build
```
4. Start the application:
```bash
npm run start
```

## Development

### Database Migrations

```bash
# Generate migration files
npm run db:generate

# Apply migrations
npm run db:migrate

# View database in Drizzle Studio
npm run db:studio
```

### Code Quality

```bash
# Run ESLint
npm run lint

# Run TypeScript compiler
npx tsc --noEmit
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Commit your changes
6. Push to the branch
7. Create a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.