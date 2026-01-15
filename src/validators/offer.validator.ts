/**
 * Validates offer data before saving to database.
 */
export class OfferValidator {
    /**
     * Validates an offer object.
     * @param offer - The offer object to validate
     * @returns Validation result with isValid flag and error messages
     */
    validate(offer: any): { isValid: boolean; errors: string[] } {
      const errors: string[] = [];
  
      if (!offer.name?.trim()) errors.push('Name is required');
      if (!offer.slug?.trim()) errors.push('Slug is required');
      if (!offer.description?.trim()) errors.push('Description is required');
      if (!offer.requirements?.trim()) errors.push('Requirements are required');
      if (!offer.thumbnail || !this.isValidUrl(offer.thumbnail)) {
        errors.push('Valid thumbnail URL is required');
      }
      if (!offer.offerUrlTemplate || !this.isValidUrl(offer.offerUrlTemplate)) {
        errors.push('Valid offer URL is required');
      }
      if (!offer.externalOfferId?.trim()) errors.push('External offer ID is required');
  
      const hasAtLeastOnePlatform = 
        offer.isDesktop === 1 || offer.isAndroid === 1 || offer.isIos === 1;
      if (!hasAtLeastOnePlatform) {
        errors.push('At least one platform must be enabled');
      }
  
      return {
        isValid: errors.length === 0,
        errors
      };
    }
  
    private isValidUrl(url: string): boolean {
      try {
        new URL(url);
        return true;
      } catch {
        return false;
      }
    }
  }