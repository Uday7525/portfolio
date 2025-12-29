# Google Analytics Configuration

## Your Measurement ID
Replace `YOUR_MEASUREMENT_ID` in `src\App.jsx` with your actual Google Analytics Measurement ID.

## How to Get Your Measurement ID:

1. Go to https://analytics.google.com/
2. Sign in with your Google account
3. Click "Admin" (gear icon in bottom left)
4. Under "Property" column, click "Data Streams"
5. Click on your web stream (or create one if you haven't)
6. Copy the **Measurement ID** (format: `G-XXXXXXXXXX`)

## Where to Add It:

Open `src\App.jsx` and find this line:
```javascript
const GA_MEASUREMENT_ID = 'YOUR_MEASUREMENT_ID';
```

Replace `'YOUR_MEASUREMENT_ID'` with your actual ID:
```javascript
const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';
```

## What Gets Tracked:

✅ Page views
✅ Project demo clicks (DevTinder, Jobby App, NxtWatch)
✅ Social media clicks (GitHub, LinkedIn, Instagram)
✅ Contact form submissions

## Viewing Your Analytics:

After deployment, visit https://analytics.google.com/ to see:
- Real-time visitors
- Total visitors (daily, weekly, monthly)
- Which projects get clicked most
- Geographic data
- Device types
- Traffic sources
