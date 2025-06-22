import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X, Cookie } from 'lucide-react';
import { useAdSense } from '@/contexts/AdSenseContext';

const CookieConsentBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { setHasConsentForAds, isConsentLoaded } = useAdSense();

  const CONSENT_KEY = 'cookie-consent';
  const CONSENT_TIMESTAMP_KEY = 'cookie-consent-timestamp';
  const CONSENT_DURATION = 365 * 24 * 60 * 60 * 1000; // 1 year in milliseconds

  useEffect(() => {
    const checkConsentStatus = () => {
      const storedConsent = localStorage.getItem(CONSENT_KEY);
      const consentTimestamp = localStorage.getItem(CONSENT_TIMESTAMP_KEY);
      
      if (storedConsent && consentTimestamp) {
        const timestamp = parseInt(consentTimestamp, 10);
        const now = Date.now();
        
        // Check if consent is still valid (within 1 year)
        if (now - timestamp < CONSENT_DURATION) {
          const consent = storedConsent === 'true';
          setHasConsentForAds(consent);
          return;
        } else {
          // Consent expired, remove old data
          localStorage.removeItem(CONSENT_KEY);
          localStorage.removeItem(CONSENT_TIMESTAMP_KEY);
        }
      }
      
      // Show banner if no valid consent found
      setIsVisible(true);
    };

    checkConsentStatus();
  }, [setHasConsentForAds]);

  const handleAccept = () => {
    const now = Date.now();
    localStorage.setItem(CONSENT_KEY, 'true');
    localStorage.setItem(CONSENT_TIMESTAMP_KEY, now.toString());
    setHasConsentForAds(true);
    setIsVisible(false);
  };

  const handleDecline = () => {
    const now = Date.now();
    localStorage.setItem(CONSENT_KEY, 'false');
    localStorage.setItem(CONSENT_TIMESTAMP_KEY, now.toString());
    setHasConsentForAds(false);
    setIsVisible(false);
  };

  const handleClose = () => {
    // Treat close as decline
    handleDecline();
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 animate-in slide-in-from-bottom-2 duration-300">
      <Card className="mx-auto max-w-4xl bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border border-gray-200 dark:border-gray-700 shadow-2xl">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <Cookie className="h-6 w-6 text-amber-500" />
            </div>
            
            <div className="flex-1 space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Cookie Consent
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  We use cookies and similar technologies to enhance your browsing experience, 
                  analyze site traffic, and display personalized advertisements. By clicking "Accept All", 
                  you consent to our use of cookies. You can manage your preferences or learn more in our{' '}
                  <a 
                    href="/privacy-policy" 
                    className="underline hover:no-underline text-blue-600 dark:text-blue-400"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Privacy Policy
                  </a>.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Button
                  onClick={handleAccept}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
                >
                  Accept All
                </Button>
                
                <Button
                  onClick={handleDecline}
                  variant="outline"
                  className="border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 px-6 py-2 rounded-lg font-medium transition-colors duration-200"
                >
                  Decline
                </Button>
              </div>
            </div>

            <button
              onClick={handleClose}
              className="flex-shrink-0 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
              aria-label="Close cookie banner"
            >
              <X className="h-5 w-5 text-gray-500 dark:text-gray-400" />
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CookieConsentBanner;
