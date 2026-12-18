# Repair part prices

[Part rates](../src/lib/partRates.json) holds a snapshot of the individual selling prices shown in [InstaFix’s public booking flow](https://www.withinstafix.com/booking) for Gurgaon on 17 December 2026. The same MobileMistri prices apply across the site. The website reads the local file and makes no requests to InstaFix.

## Coverage

The snapshot supplies 3,969 part options for 195 phones. iPad and MacBook repairs are quote-only. Their model lists are independent of phone pricing.

## Updating the snapshot

1. Select the device, model and repair issue. Check the separate damage paths for working displays with cracked glass, complete display replacements and inner or outer folding screens.
2. Use the current selling price in whole rupees before the MobileMistri discount. Ignore crossed-out MRPs, missing rates, zero-price items, home diagnosis fees and device sales. Keep the existing non-part service prices in [contentData.js](../src/lib/contentData.js).
3. Match the exact name in the [phone catalogue](../src/lib/phoneBrands.json). Retain different grades, positions and colours that change the price. Merge identical prices for the same part across colours.
4. [Pricing](../src/lib/pricing.js) converts each listed rupee to 90 paise, so ₹11,749 becomes ₹10,574.10. Keep the full reference amount in the JSON to avoid applying the discount twice.
5. Update the snapshot date and coverage when refreshing prices. Run `npm test -- --watchAll=false --runInBand` and `npm run build` from the frontend directory. Verify the Services list, quotes and booking summary for any changed models.
