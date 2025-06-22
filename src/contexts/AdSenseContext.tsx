import React, { createContext, useContext, useState, useEffect } from 'react';

interface AdSenseContextType {
  hasConsentForAds: boolean;
  setHasConsentForAds: (consent: boolean) => void;
  isConsentLoaded: boolean;
}

const AdSenseContext = createContext<AdSenseContextType | undefined>(undefined);

export const useAdSense = () => {
  const context = useContext(AdSenseContext);
  if (context === undefined) {
    throw new Error('useAdSense must be used within an AdSenseProvider');
  }
  return context;
};

interface AdSenseProviderProps {
  children: React.ReactNode;
}

export const AdSenseProvider: React.FC<AdSenseProviderProps> = ({ children }) => {
  const [hasConsentForAds, setHasConsentForAds] = useState(false);
  const [isConsentLoaded, setIsConsentLoaded] = useState(false);

  useEffect(() => {
    // Check for existing consent on app load
    const checkExistingConsent = () => {
      const storedConsent = localStorage.getItem('cookie-consent');
      const consentTimestamp = localStorage.getItem('cookie-consent-timestamp');
      
      if (storedConsent && consentTimestamp) {
        const timestamp = parseInt(consentTimestamp, 10);
        const now = Date.now();
        const CONSENT_DURATION = 365 * 24 * 60 * 60 * 1000; // 1 year
        
        // Check if consent is still valid
        if (now - timestamp < CONSENT_DURATION) {
          const consent = storedConsent === 'true';
          setHasConsentForAds(consent);
        }
      }
      
      setIsConsentLoaded(true);
    };

    checkExistingConsent();
  }, []);

  const handleConsentChange = (consent: boolean) => {
    setHasConsentForAds(consent);
  };

  const value: AdSenseContextType = {
    hasConsentForAds,
    setHasConsentForAds: handleConsentChange,
    isConsentLoaded,
  };

  return (
    <AdSenseContext.Provider value={value}>
      {children}
    </AdSenseContext.Provider>
  );
};

export default AdSenseProvider;
