export interface LogoSearchResult {
  found: boolean;
  logos: string[];
  message: string;
}

export class LogoSearchService {
  private static async testLogoUrl(url: string): Promise<boolean> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);
      
      const response = await fetch(url, { 
        method: 'HEAD',
        signal: controller.signal
      });
      
      clearTimeout(timeoutId);
      const isValid = response.ok && response.status === 200;
      return isValid;
    } catch {
      return false;
    }
  }

  private static generateLogoSources(companyName: string): string[] {
    const cleanName = companyName.replace(/\s+/g, '').replace(/[^a-z0-9]/g, '');
    
    return [
      `https://logo.clearbit.com/${cleanName}.com`,
      `https://logo.clearbit.com/${companyName.replace(/\s+/g, '')}.com`,
      
      // Google Favicon service
      `https://www.google.com/s2/favicons?domain=${cleanName}.com&sz=128`,
      
      // Logo.dev API
      `https://img.logo.dev/${cleanName}.com?token=pk_X-1ZO13GSgeOoUrIuJ6GMQ`,
      
      `https://logo.clearbit.com/www.${cleanName}.com`,
      `https://logo.clearbit.com/${cleanName}.co.uk`,
      `https://www.google.com/s2/favicons?domain=www.${cleanName}.com&sz=128`,
      
      // Company name first word only (for multi-word names)
      ...(companyName.includes(' ') ? [
        `https://logo.clearbit.com/${companyName.split(' ')[0].toLowerCase()}.com`,
        `https://www.google.com/s2/favicons?domain=${companyName.split(' ')[0].toLowerCase()}.com&sz=128`
      ] : []),
    ];
  }

  static async searchForLogos(cardName: string): Promise<LogoSearchResult> {
    if (!cardName.trim()) {
      return {
        found: false,
        logos: [],
        message: 'Please enter a card name first to search for logos'
      };
    }

    try {
      const companyName = cardName.trim().toLowerCase();
      const logoSources = this.generateLogoSources(companyName);
      
      const validLogos: string[] = [];

      // Test URLs in parallel with limit
      const batchSize = 3; // Test 3 URLs at a time
      for (let i = 0; i < logoSources.length; i += batchSize) {
        const batch = logoSources.slice(i, i + batchSize);
        
        // Test batch in parallel
        const batchResults = await Promise.allSettled(
          batch.map(async (logoUrl) => {
            const isValid = await this.testLogoUrl(logoUrl);
            return { logoUrl, isValid };
          })
        );

        // Process batch results
        for (const result of batchResults) {
          if (result.status === 'fulfilled' && result.value.isValid) {
            validLogos.push(result.value.logoUrl);
          }
        }

        if (validLogos.length >= 3) {
          break; // Stop after finding 3 logos
        }
      }

      if (validLogos.length > 0) {
        return {
          found: true,
          logos: validLogos,
          message: `Found ${validLogos.length} logo(s) for "${cardName}". Select one below.`
        };
      } else {
        return {
          found: false,
          logos: [],
          message: `No logos found for "${cardName}". Check spelling or try a different name.`
        };
      }
    } catch (error) {
      console.error('Error searching for logo:', error);
      return {
        found: false,
        logos: [],
        message: 'Failed to search for logos. Please check your internet connection and try again.'
      };
    }
  }

  static async downloadLogoAsBase64(logoUrl: string): Promise<string> {
    try {
      const response = await fetch(logoUrl);
      const blob = await response.blob();
      
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          resolve(reader.result as string);
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    } catch (error) {
      console.error('Error downloading logo:', error);
      throw new Error('Failed to download logo.');
    }
  }
}