import { IOfferProvider } from '../interfaces/offer-provider.interface';

export const payload = {
    query: {
        pubid: "1",
        appid: 1,
        country: "",
        platform: "all",
    },
    response: {
        currency_name: "Coins",
        offers_count: 2729,
        // this will be an array of offers
        // this can be multiple, so please consider this
        offers: [
            {
                // should be mapped to `externalOfferId`
                offer_id: "19524555",
                // should be mapped to `name`
                offer_name: "MyGym - iOS",
                // should be mapped to `description`
                offer_desc: "Play and reach level 23 within 14 days.",
                // should be mapped to `requirements`
                call_to_action: "Play and reach level 23 within 14 days.",
                disclaimer:
                    "This offer rewards within 24 hours. New users only.",
                // should be mapped to offerUrlTemplate
                offer_url:
                    "https://some.url",
                offer_url_easy:
                    "https://some.url",
                payout: 10.675,
                payout_type: "cpe",
                amount: 8873,
                // should be mapped to `thumbnail`
                image_url:
                    "https://some.url",
                image_url_220x124:
                    "https://some.url",
                countries: ["NZ"],
                // combine platform and device to map to `isDesktop`, `isAndroid`, `isIos`
                platform: "mobile", // possible values are "desktop" | "mobile"
                device: "iphone_ipad", // anything else should be considered as android
                category: {
                    "9": "Mobile Apps",
                },
                last_modified: 1645095666,
                preview_url: "https://some.url",
                package_id: "idnumbers",
                verticals: [
                    {
                        vertical_id: "4",
                        vertical_name: "Lifestyle",
                    },
                    {
                        vertical_id: "11",
                        vertical_name: "Health",
                    },
                ],
            },
        ],
    },
};

export class Offer1Provider implements IOfferProvider {
  getProviderName(): string {
    return 'offer1';
  }

  async fetchOffers(): Promise<any> {
    return Promise.resolve(payload);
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
    const offers = response.response?.offers || [];
    
    return offers.map((offer: any) => {
      const isDesktop = offer.platform === 'desktop' ? 1 : 0;
      const isIos = offer.platform === 'mobile' && offer.device === 'iphone_ipad' ? 1 : 0;
      const isAndroid = offer.platform === 'mobile' && offer.device !== 'iphone_ipad' ? 1 : 0;

      const slug = this.generateSlug(offer.offer_name);

      return {
        name: offer.offer_name,
        slug: slug,
        description: offer.offer_desc || '',
        requirements: offer.call_to_action || '',
        thumbnail: offer.image_url || offer.image_url_220x124 || '',
        isDesktop,
        isAndroid,
        isIos,
        offerUrlTemplate: offer.offer_url || offer.offer_url_easy || '',
        externalOfferId: String(offer.offer_id),
      };
    });
  }

  private generateSlug(name: string): string {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  }
}