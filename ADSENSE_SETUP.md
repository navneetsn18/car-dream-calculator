# Google AdSense Integration Setup

This project includes a complete Google AdSense integration with GDPR compliance features. Follow these steps to set up AdSense for your car loan calculator.

# AdSense Policy Compliance

**IMPORTANT:**
- Never render Google AdSense ads on pages without substantial publisher content (e.g., 404, under construction, navigation-only, or alert-only pages).
- Only render ads on content-rich pages that provide value to users.
- This is required to comply with AdSense Program Policies and avoid violations.

## Features Implemented

✅ **Production-only loading**: Ads only load in production builds  
✅ **Responsive ad units**: Banner ads under results, rectangle ads between cards  
✅ **Lazy loading**: Ads load only when they come into view (minimizes CLS)  
✅ **GDPR compliance**: Cookie consent banner with 1-year consent persistence  
✅ **Environment configuration**: Easy setup through environment variables  

## Setup Instructions

### 1. Google AdSense Account Setup

1. **Apply for Google AdSense** at [https://adsense.google.com](https://adsense.google.com)
2. **Get your Publisher ID** (format: `ca-pub-XXXXXXXXXXXXXXXXX`)
3. **Create ad units** in your AdSense dashboard:
   - Create a **Banner** ad unit for under results placement
   - Create a **Rectangle/Square** ad unit for between cards placement
4. **Note down the Ad Slot IDs** for each ad unit

### 2. Environment Configuration

1. **Copy the example file**:
   ```bash
   cp .env.example .env.local
   ```

2. **Update the environment variables** in `.env.local`:
   ```env
   # Replace with your actual Google AdSense Publisher ID
   VITE_ADSENSE_PUBLISHER_ID=ca-pub-YOUR_ACTUAL_PUBLISHER_ID

   # Replace with your actual ad slot IDs from AdSense dashboard
   VITE_ADSENSE_BANNER_SLOT=1234567890
   VITE_ADSENSE_RECTANGLE_SLOT=0987654321

   # Optional: Update privacy policy URL
   VITE_PRIVACY_POLICY_URL=/privacy-policy
   ```

### 3. Production Deployment

1. **Add environment variables** to your hosting platform (Vercel, Netlify, etc.)
2. **Build for production**:
   ```bash
   npm run build
   ```

3. **Deploy** the production build

### 4. AdSense Domain Verification

1. **Add your domain** in AdSense dashboard under Sites
2. **Verify ownership** of your domain
3. **Wait for approval** (can take 24-48 hours)

## Ad Placements

### Banner Ad (Under Results)
- **Location**: Below the calculation results section
- **Format**: Responsive banner
- **Component**: `<BannerAd className="mt-6" />`

### Rectangle Ad (Between Cards)
- **Location**: Between input cards and results
- **Format**: 300x250 rectangle
- **Component**: `<RectangleAd className="my-6" />`

## GDPR Compliance

The implementation includes a complete GDPR-compliant cookie consent system:

- **Cookie banner** appears on first visit
- **Accept/Decline options** for user consent
- **1-year consent persistence** in localStorage
- **Ads only load** with user consent
- **Privacy policy link** (customize the URL in environment variables)

## Development vs Production

### Development Mode
- Shows **placeholder ads** with dashed borders
- **No actual AdSense scripts** loaded
- **No tracking** or data collection

### Production Mode
- **Real ads** load only with user consent
- **Full AdSense integration** with lazy loading
- **GDPR compliance** enforced

## Customization

### Adding More Ad Units

1. **Create new ad components** in `src/components/AdComponents.tsx`:
   ```tsx
   export const NewAdUnit: React.FC<{ className?: string }> = ({ className }) => {
     const { hasConsentForAds, isConsentLoaded } = useAdSense();
     
     if (!isConsentLoaded || !hasConsentForAds) {
       return null;
     }
     
     return (
       <div className={className}>
         <GoogleAdSense
           adSlot="YOUR_NEW_AD_SLOT_ID"
           adFormat="auto"
           responsive={true}
         />
       </div>
     );
   };
   ```

2. **Import and use** in your components:
   ```tsx
   import { NewAdUnit } from './AdComponents';
   
   // In your component JSX
   <NewAdUnit className="my-4" />
   ```

### Styling Ad Containers

Ads inherit the styling from their parent containers. You can customize:

- **Spacing**: Use Tailwind classes like `mt-6`, `mb-4`, `my-8`
- **Alignment**: Use `flex justify-center` for center alignment
- **Responsive behavior**: Use responsive Tailwind classes

## Performance Optimization

The implementation includes several performance optimizations:

1. **Lazy Loading**: Ads load only when visible (reduces initial page load)
2. **Intersection Observer**: Uses modern browser API for efficient visibility detection
3. **Script Deduplication**: AdSense script loads only once per page
4. **CLS Prevention**: Fixed heights prevent layout shifts
5. **Conditional Loading**: Ads don't load without consent or in development

## Troubleshooting

### Ads Not Showing
1. **Check environment variables** are set correctly
2. **Verify you're in production mode** (`npm run build` + `npm run preview`)
3. **Confirm user has given consent** via the cookie banner
4. **Check browser console** for AdSense errors
5. **Verify domain is approved** in AdSense dashboard

### GDPR Compliance Issues
1. **Test the cookie banner** appears on first visit
2. **Check localStorage** contains consent data
3. **Verify ads don't load** when consent is declined
4. **Test consent expiration** (resets after 1 year)

### Development Testing
To test the production behavior in development:
1. Temporarily set `const isProduction = true;` in `GoogleAdSense.tsx`
2. Add your actual AdSense IDs to see real ads
3. **Remember to revert** before deploying

## Support

For issues with:
- **AdSense approval**: Check Google AdSense Help Center
- **GDPR compliance**: Consult with legal experts for your region
- **Technical implementation**: Check browser console for errors
