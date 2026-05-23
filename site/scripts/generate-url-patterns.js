/**
 * Generate URL patterns for deleted routes
 * This helps you create a list of URLs that were deleted based on route patterns
 * 
 * Usage:
 * node scripts/generate-url-patterns.js
 */

const fs = require('fs');

// Your deleted route patterns
const DELETED_ROUTES = [
  {
    pattern: '/[state]/[region]/[material]',
    description: 'State/Region/Material pages',
  },
  {
    pattern: '/[state]/[region]',
    description: 'State/Region pages',
  },
];

// Common US states (add more as needed)
const STATES = [
  'alabama', 'alaska', 'arizona', 'arkansas', 'california', 'colorado',
  'connecticut', 'delaware', 'florida', 'georgia', 'hawaii', 'idaho',
  'illinois', 'indiana', 'iowa', 'kansas', 'kentucky', 'louisiana',
  'maine', 'maryland', 'massachusetts', 'michigan', 'minnesota',
  'mississippi', 'missouri', 'montana', 'nebraska', 'nevada',
  'new-hampshire', 'new-jersey', 'new-mexico', 'new-york',
  'north-carolina', 'north-dakota', 'ohio', 'oklahoma', 'oregon',
  'pennsylvania', 'rhode-island', 'south-carolina', 'south-dakota',
  'tennessee', 'texas', 'utah', 'vermont', 'virginia', 'washington',
  'west-virginia', 'wisconsin', 'wyoming',
];

// Common regions/cities (examples - you'll need to expand this)
const REGIONS = {
  'california': ['los-angeles', 'san-francisco', 'san-diego', 'sacramento', 'san-jose'],
  'texas': ['houston', 'dallas', 'austin', 'san-antonio', 'fort-worth'],
  'florida': ['miami', 'tampa', 'orlando', 'jacksonville', 'tallahassee'],
  'new-york': ['new-york-city', 'buffalo', 'rochester', 'albany', 'syracuse'],
  'illinois': ['chicago', 'springfield', 'naperville', 'peoria', 'rockford'],
  // Add more states and their regions as needed
};

// Materials that were in your routes
const MATERIALS = [
  'batteries', 'electronics', 'paint', 'mattresses', 'tires',
  'motor-oil', 'light-bulbs', 'prescription-drugs', 'chemicals',
  'appliances', 'medical-sharps', 'fire-extinguishers', 'propane-tanks',
];

/**
 * Generate URLs based on patterns
 */
function generateUrls() {
  const urls = [];
  const baseUrl = 'https://disposalgrid.com';

  console.log('🔧 Generating URL patterns for deleted routes...\n');

  // Generate State/Region/Material URLs
  console.log('📍 Generating State/Region/Material URLs...');
  let count = 0;
  for (const state of STATES) {
    if (REGIONS[state]) {
      for (const region of REGIONS[state]) {
        for (const material of MATERIALS) {
          urls.push(`${baseUrl}/${state}/${region}/${material}`);
          count++;
        }
      }
    }
  }
  console.log(`   Generated ${count} URLs\n`);

  // Generate State/Region URLs
  console.log('📍 Generating State/Region URLs...');
  count = 0;
  for (const state of STATES) {
    if (REGIONS[state]) {
      for (const region of REGIONS[state]) {
        urls.push(`${baseUrl}/${state}/${region}`);
        count++;
      }
    }
  }
  console.log(`   Generated ${count} URLs\n`);

  return urls;
}

/**
 * Main function
 */
function main() {
  console.log('🎯 URL Pattern Generator for Deleted Routes\n');
  console.log('This script generates potential URLs based on your deleted route patterns.\n');

  // Generate URLs
  const urls = generateUrls();

  console.log(`✅ Total URLs generated: ${urls.length}\n`);

  // Save to file
  const outputFile = 'generated-urls-to-check.txt';
  fs.writeFileSync(outputFile, urls.join('\n'));
  console.log(`💾 Saved to: ${outputFile}\n`);

  // Show preview
  console.log('Preview (first 10 URLs):');
  urls.slice(0, 10).forEach((url, i) => {
    console.log(`  ${i + 1}. ${url}`);
  });
  if (urls.length > 10) {
    console.log(`  ... and ${urls.length - 10} more\n`);
  }

  // Provide instructions
  console.log('\n⚠️  IMPORTANT:');
  console.log('   This is a GENERATED list based on common patterns.');
  console.log('   Not all of these URLs may have actually existed on your site.\n');

  console.log('📋 Next Steps:');
  console.log('   1. Review generated-urls-to-check.txt');
  console.log('   2. Check which URLs actually return 404:');
  console.log('      cp generated-urls-to-check.txt urls-to-check.txt');
  console.log('      node scripts/check-404-urls.js');
  console.log('   3. OR use Google Search Console to get actual indexed URLs:');
  console.log('      - Export 404 pages from Search Console');
  console.log('      - Use extract-search-console-csv.js to process the export');
  console.log('');

  console.log('💡 TIP:');
  console.log('   The most accurate method is to export URLs from Google Search Console');
  console.log('   rather than generating patterns. This script is useful as a supplement.\n');
}

// Run the script
main();
