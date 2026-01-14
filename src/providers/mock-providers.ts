import { IOfferProvider } from '../interfaces/offer-provider.interface';

/**
 * Mock providers for testing scalability
 * These demonstrate how easy it is to add new providers
 */

export class MockProvider3 implements IOfferProvider {
  getProviderName(): string {
    return 'provider3';
  }

  async fetchOffers(): Promise<any> {
    return Promise.resolve({
      offers: [
        {
          id: 'mock3-1',
          title: 'Mock Offer 3-1',
          desc: 'Description for mock offer 3-1',
          requirement: 'Complete the task',
          image: 'https://example.com/image3-1.jpg',
          url: 'https://example.com/offer3-1',
          platforms: ['ios', 'android'],
        },
      ],
    });
  }

  transformToOffers(response: any): Array<{
    name: string;
    slug: string;
    description: string;
    requirements: string;
    thumbnail: string;
    isDesktop: number;
    isAndroid: number;
    isIos: number;
    offerUrlTemplate: string;
    externalOfferId: string;
  }> {
    return response.offers.map((offer: any) => ({
      name: offer.title,
      slug: offer.title.toLowerCase().replace(/\s+/g, '-'),
      description: offer.desc,
      requirements: offer.requirement,
      thumbnail: offer.image,
      isDesktop: 0,
      isAndroid: offer.platforms.includes('android') ? 1 : 0,
      isIos: offer.platforms.includes('ios') ? 1 : 0,
      offerUrlTemplate: offer.url,
      externalOfferId: offer.id,
    }));
  }
}

// Example: You can create many more mock providers following the same pattern
// Each provider just needs to implement IOfferProvider interface

export class MockProvider4 implements IOfferProvider {
  getProviderName(): string {
    return 'provider4';
  }

  async fetchOffers(): Promise<any> {
    return Promise.resolve({ data: [] });
  }

  transformToOffers(): any[] {
    return [];
  }
}

// Helper function to generate multiple mock providers for testing
export function generateMockProviders(count: number): IOfferProvider[] {
  const providers: IOfferProvider[] = [];
  
  for (let i = 5; i <= count + 4; i++) {
    providers.push({
      getProviderName: () => `mock-provider-${i}`,
      fetchOffers: async () => Promise.resolve({ offers: [] }),
      transformToOffers: () => [],
    } as IOfferProvider);
  }
  
  return providers;
}

