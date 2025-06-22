import React from 'react';
import GoogleAdSense from './GoogleAdSense';
import { useAdSense } from '@/contexts/AdSenseContext';

// Banner Ad Component (for under results)
export const BannerAd: React.FC<{ className?: string }> = ({ className }) => {
  const { hasConsentForAds, isConsentLoaded } = useAdSense();

  // Don't render if consent is not loaded yet or user declined
  if (!isConsentLoaded || !hasConsentForAds) {
    return null;
  }

  return (
    <div className={`w-full ${className}`}>
      <GoogleAdSense
        adSlot={import.meta.env.VITE_ADSENSE_BANNER_SLOT || '1234567890'}
        adFormat="auto"
        className="min-h-[100px] max-w-full"
        style={{ minHeight: '100px' }}
        responsive={true}
      />
    </div>
  );
};

// Rectangle Ad Component (for between cards)
export const RectangleAd: React.FC<{ className?: string }> = ({ className }) => {
  const { hasConsentForAds, isConsentLoaded } = useAdSense();

  // Don't render if consent is not loaded yet or user declined
  if (!isConsentLoaded || !hasConsentForAds) {
    return null;
  }

  return (
    <div className={`w-full flex justify-center ${className}`}>
      <GoogleAdSense
        adSlot={import.meta.env.VITE_ADSENSE_RECTANGLE_SLOT || '0987654321'}
        adFormat="rectangle"
        className="max-w-[300px] min-h-[250px]"
        style={{ width: '300px', height: '250px' }}
        responsive={false}
      />
    </div>
  );
};

// Responsive Ad Component (general purpose)
export const ResponsiveAd: React.FC<{ 
  adSlot: string;
  className?: string;
  minHeight?: string;
}> = ({ adSlot, className, minHeight = '100px' }) => {
  const { hasConsentForAds, isConsentLoaded } = useAdSense();

  // Don't render if consent is not loaded yet or user declined
  if (!isConsentLoaded || !hasConsentForAds) {
    return null;
  }

  return (
    <div className={`w-full ${className}`}>
      <GoogleAdSense
        adSlot={adSlot}
        adFormat="auto"
        className="w-full"
        style={{ minHeight }}
        responsive={true}
      />
    </div>
  );
};
