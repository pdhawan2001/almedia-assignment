export interface IOfferProvider {
    getProviderName(): string;
    fetchOffers(): Promise<any>;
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
    }>;
  }
  
  