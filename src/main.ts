import 'reflect-metadata';
import { createConnection, getRepository } from 'typeorm';

// Load environment variables from .env file (if dotenv is available)
try {
  require('dotenv').config();
} catch (e) {
  // dotenv not available, use environment variables directly
}
import { Offer } from './entities/offer.entity';
import { OfferSyncService } from './services/offer-sync.services';
import { ProviderRegistry } from './providers/provider-registry';

async function main() {
  try {
    // Initialize database connection
    console.log('Connecting to database...');
    // Local testing defaults - no environment variables needed
    const connection = await createConnection({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306'),
      username: process.env.DB_USERNAME || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_DATABASE || 'almedia_db',
      entities: [Offer],
      synchronize: process.env.DB_SYNCHRONIZE !== 'false', // Default to true for local testing
      logging: process.env.DB_LOGGING === 'true', // Default to false
    });
    console.log('Database connected successfully!');

    const offerRepository = getRepository(Offer);

    // Get all registered providers - scales to 20+ providers easily
    const providers = ProviderRegistry.getAllProviders();
    console.log(`\n📋 Registered ${providers.length} provider(s)\n`);

    const syncService = new OfferSyncService(offerRepository, providers);
    
    const results = await syncService.syncAllProviders();
    
    console.log('Final Results:', results);

    // Close the connection
    await connection.close();
    console.log('Database connection closed.');
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

// Run the main function
main();
