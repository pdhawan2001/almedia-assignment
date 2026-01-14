# Almedia Assignment

A TypeScript project for syncing offers from multiple providers to a MySQL database using TypeORM.

## Prerequisites

- Node.js (v14 or higher)
- MySQL database server
- npm or yarn

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up your database:**
   - Create a MySQL database (e.g., `almedia_db`)
   - Copy `.env.example` to `.env` and update with your database credentials:
     ```bash
     cp .env.example .env
     ```
   - Edit `.env` with your database configuration:
     ```
     DB_HOST=localhost
     DB_PORT=3306
     DB_USERNAME=root
     DB_PASSWORD=your_password
     DB_DATABASE=almedia_db
     DB_SYNCHRONIZE=true  # Set to true for development (auto-creates tables)
     DB_LOGGING=false
     ```

3. **Run the application:**
   ```bash
   npm start
   ```
   
   Or using ts-node directly:
   ```bash
   npx ts-node src/main.ts
   ```

## Environment Variables

- `DB_HOST` - MySQL host (default: localhost)
- `DB_PORT` - MySQL port (default: 3306)
- `DB_USERNAME` - MySQL username (default: root)
- `DB_PASSWORD` - MySQL password (default: empty)
- `DB_DATABASE` - Database name (default: almedia_db)
- `DB_SYNCHRONIZE` - Auto-sync database schema (default: false)
- `DB_LOGGING` - Enable SQL query logging (default: false)

## Project Structure

```
src/
├── entities/          # TypeORM entities
├── interfaces/        # TypeScript interfaces
├── providers/         # Offer providers (offer1, offer2)
├── services/          # Business logic services
├── validators/        # Data validators
└── main.ts           # Entry point
```

## How It Works

1. The application connects to the MySQL database
2. Fetches offers from registered providers (Offer1Provider, Offer2Provider)
3. Transforms the provider-specific data into a unified format
4. Validates each offer
5. Saves valid offers to the database
6. Reports the sync results

## Notes

- Make sure your MySQL server is running before starting the application
- For development, set `DB_SYNCHRONIZE=true` to automatically create/update database tables
- For production, set `DB_SYNCHRONIZE=false` and use migrations instead

