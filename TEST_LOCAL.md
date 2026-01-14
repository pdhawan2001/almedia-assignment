# Testing with Local Values

## Quick Test Steps

The code uses these **default local values** (no .env file needed):

- **Host**: `localhost`
- **Port**: `3306`
- **Username**: `root`
- **Password**: `` (empty)
- **Database**: `almedia_db`
- **Synchronize**: `true` (auto-creates tables)
- **Logging**: `false`

## Step 1: Start MySQL

Make sure MySQL is running:
```bash
# On macOS with Homebrew:
brew services start mysql

# Or check if it's running:
mysql -u root -e "SELECT 1"
```

## Step 2: Create Database (if needed)

```bash
mysql -u root -e "CREATE DATABASE IF NOT EXISTS almedia_db;"
```

## Step 3: Run the Test

```bash
npm start
```

That's it! The application will:
1. Connect to MySQL using the default values above
2. Auto-create the `offers` table (because synchronize=true)
3. Fetch offers from both providers
4. Transform and validate the data
5. Save valid offers to the database
6. Display the results

## Custom Values

If you need different values, set environment variables:
```bash
DB_HOST=localhost DB_USERNAME=myuser DB_PASSWORD=mypass DB_DATABASE=mydb npm start
```

Or create a `.env` file with your values.
