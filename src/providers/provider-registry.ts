import { IOfferProvider } from '../interfaces/offer-provider.interface';
import { Offer1Provider } from './offer1.payload';
import { Offer2Provider } from './offer2.payload';

/**
 * Provider Registry - Centralized place to register all offer providers
 * 
 * To add a new provider:
 * 1. Create a new provider class implementing IOfferProvider
 * 2. Import it above
 * 3. Add it to the providers array below
 * 
 * This keeps the main.ts clean and makes it easy to manage 20+ providers
 */
export class ProviderRegistry {
  /**
   * Get all registered providers
   * This method can be extended to:
   * - Load providers from configuration
   * - Enable/disable providers dynamically
   * - Filter providers by environment
   */
  static getAllProviders(): IOfferProvider[] {
    return [
      new Offer1Provider(),
      new Offer2Provider(),
      // Add more providers here as you create them:
      // new Offer3Provider(),
      // new Offer4Provider(),
      // ... up to 20+ providers
    ];
  }

  /**
   * Get providers by name (useful for testing specific providers)
   */
  static getProvidersByNames(names: string[]): IOfferProvider[] {
    const allProviders = this.getAllProviders();
    return allProviders.filter(p => names.includes(p.getProviderName()));
  }

  /**
   * Get a single provider by name
   */
  static getProviderByName(name: string): IOfferProvider | undefined {
    return this.getAllProviders().find(p => p.getProviderName() === name);
  }

  /**
   * Get count of registered providers
   */
  static getProviderCount(): number {
    return this.getAllProviders().length;
  }
}

