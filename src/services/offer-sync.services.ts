import { IOfferProvider } from '../interfaces/offer-provider.interface';
import { OfferValidator } from '../validators/offer.validator';
import { Offer } from '../entities/offer.entity';
import { Repository } from 'typeorm';

/**
 * Service for syncing offers from multiple providers to the database.
 * Handles fetching, transforming, validating, and saving offers.
 */
export class OfferSyncService {
  constructor(
    private readonly offerRepository: Repository<Offer>,
    private readonly providers: IOfferProvider[]
  ) {}

  /**
   * Syncs offers from all registered providers.
   * @returns Results object with totals and per-provider stats
   */
  async syncAllProviders() {
    console.log(`\n🚀 Starting sync for ${this.providers.length} providers\n`);

    const results = {
      totalProcessed: 0,
      totalSuccess: 0,
      totalFailed: 0,
      byProvider: {} as Record<string, any>
    };

    for (const provider of this.providers) {
      const providerName = provider.getProviderName();
      console.log(`[${providerName}] Starting...`);

      try {
        const result = await this.syncProvider(provider);
        results.byProvider[providerName] = result;
        results.totalProcessed += result.processed;
        results.totalSuccess += result.success;
        results.totalFailed += result.failed;

        console.log(`[${providerName}] ✓ Done: ${result.success} saved, ${result.failed} failed\n`);
      } catch (error) {
        console.error(`[${providerName}] ✗ Fatal error:`, error);
        results.byProvider[providerName] = { error: String(error) };
      }
    }

    console.log(`\n✅ Sync complete: ${results.totalSuccess}/${results.totalProcessed} saved\n`);
    return results;
  }

  private async syncProvider(provider: IOfferProvider) {
    const validator = new OfferValidator();
    const providerName = provider.getProviderName();
    
    let processed = 0;
    let success = 0;
    let failed = 0;

    // Fetch offers from provider
    const response = await provider.fetchOffers();
    
    // Transform to our format
    const offers = provider.transformToOffers(response);
    processed = offers.length;

    // Process each offer
    for (const offerData of offers) {
      const validation = validator.validate(offerData);

      if (!validation.isValid) {
        console.warn(
          `[${providerName}] ⚠️  Skipping offer ${offerData.externalOfferId}: ${validation.errors.join(', ')}`
        );
        failed++;
        continue;
      }

      try {
        // Check if offer already exists (by slug - unique constraint)
        const existingOffer = await this.offerRepository.findOne({
          where: { slug: offerData.slug }
        });

        if (existingOffer) {
          // Update existing offer
          Object.assign(existingOffer, offerData, { providerName });
          await this.offerRepository.save(existingOffer);
          success++;
        } else {
          // Create new offer
          const offer = this.offerRepository.create({
            ...offerData,
            providerName
          });
          await this.offerRepository.save(offer);
          success++;
        }
      } catch (error) {
        console.warn(
          `[${providerName}] ⚠️  Failed to save ${offerData.externalOfferId}:`,
          error instanceof Error ? error.message : String(error)
        );
        failed++;
      }
    }

    return { processed, success, failed };
  }
}