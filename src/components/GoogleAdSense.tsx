import React, { useEffect, useRef, useState } from 'react';
import { useAdSense } from '@/contexts/AdSenseContext';

interface GoogleAdSenseProps {
  adSlot: string;
  adFormat?: string;
  adLayoutKey?: string;
  className?: string;
  style?: React.CSSProperties;
  responsive?: boolean;
}

const GoogleAdSense: React.FC<GoogleAdSenseProps> = ({
  adSlot,
  adFormat = 'auto',
  adLayoutKey,
  className,
  style,
  responsive = true,
}) => {
  const adRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const { hasConsentForAds, isConsentLoaded } = useAdSense();

  // Only load ads in production and with user consent
  const isProduction = import.meta.env.PROD;
  const shouldLoadAds = isProduction && hasConsentForAds && isConsentLoaded;

  useEffect(() => {
    if (!shouldLoadAds) return;

    // Load AdSense script if not already loaded
    const loadAdSenseScript = () => {
      if (window.adsbygoogle || document.querySelector('script[src*="adsbygoogle.js"]')) {
        setIsLoaded(true);
        return;
      }

      const publisherId = import.meta.env.VITE_ADSENSE_PUBLISHER_ID || 'ca-pub-YOUR_PUBLISHER_ID';
      const script = document.createElement('script');
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisherId}`;
      script.async = true;
      script.crossOrigin = 'anonymous';
      script.onload = () => setIsLoaded(true);
      script.onerror = () => console.error('Failed to load AdSense script');
      document.head.appendChild(script);
    };

    // Intersection Observer for lazy loading
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          loadAdSenseScript();
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '100px' }
    );

    if (adRef.current) {
      observer.observe(adRef.current);
    }

    return () => observer.disconnect();
  }, [shouldLoadAds, isVisible]);

  useEffect(() => {
    if (!shouldLoadAds || !isLoaded || !isVisible || !window.adsbygoogle) return;

    try {
      // Push the ad to AdSense queue
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (error) {
      console.error('AdSense error:', error);
    }
  }, [isLoaded, isVisible, shouldLoadAds]);

  // Don't render if no consent or in development
  if (!shouldLoadAds) {
    return (
      <div className={`${className} bg-gray-200 dark:bg-gray-700 rounded-lg border-2 border-dashed border-gray-400 dark:border-gray-500 p-4 text-center`} style={style}>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          AdSense Ad Placeholder (Development Mode)
        </p>
      </div>
    );
  }

  return (
    <div ref={adRef} className={className} style={style}>
      {isVisible && (
        <ins
          className="adsbygoogle"
          style={{ display: 'block', ...style }}
          data-ad-client={import.meta.env.VITE_ADSENSE_PUBLISHER_ID || 'ca-pub-YOUR_PUBLISHER_ID'}
          data-ad-slot={adSlot}
          data-ad-format={adFormat}
          data-ad-layout-key={adLayoutKey}
          data-full-width-responsive={responsive ? 'true' : 'false'}
        />
      )}
    </div>
  );
};

// Extend window interface for TypeScript
declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

export default GoogleAdSense;
