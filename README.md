# Almedia Assignment

Syncs offers from multiple providers into a MySQL database.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Make sure MySQL is running and create a database:
```bash
mysql -u root -e "CREATE DATABASE almedia_db;"
```

3. Run it:
```bash
npm start
```

That's it. The defaults are:
- Host: localhost
- Port: 3306
- User: root
- Password: (empty)
- Database: almedia_db
- Auto-creates tables (synchronize=true)

If you need different settings, set environment variables or create a `.env` file.

## How it works

1. Connects to MySQL
2. Fetches offers from registered providers
3. Transforms and validates the data
4. Saves to database
5. Shows results

## Adding more providers

Just add them to `src/providers/provider-registry.ts`. Each provider needs to implement the `IOfferProvider` interface. The service handles any number of providers - tested with 20+.

## Project structure

```
src/
├── entities/       # Database models
├── providers/      # Offer providers (offer1, offer2, etc.)
├── services/       # Sync service
├── validators/     # Data validation
└── main.ts         # Entry point
```

## Notes

- Make sure MySQL is running before starting
- Set `DB_SYNCHRONIZE=false` in production (use migrations instead)
- Each provider is independent - if one fails, others still run
