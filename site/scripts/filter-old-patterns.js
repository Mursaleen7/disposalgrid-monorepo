/**
 * Filter Old URL Patterns
 * 
 * This script reads a list of URLs and filters out old patterns
 * that should be deindexed
 * 
 * Usage:
 * 1. Create extracted-urls.txt with one URL per line
 * 2. Run: node scripts/filter-old-patterns.js
 * 3. Results saved to old-urls-found.txt
 */

const fs = require('fs');

// Configuration
const INPUT_FILE = 'extracted-urls.txt';
const OUTPUT_OLD = 'old-urls-found.txt';
const OUTPUT_NEW = 'new-urls-found.txt';

// Old URL patterns to match
const OLD_PATTERNS = [
  // Pattern: /state/region/material (3 segments)
  /^https?:\/\/(www\.)?disposalgrid\.com\/[a-z-]+\/[a-z-]+\/[a-z-]+\/?$/i,
  
  // Pattern: /state/region (2 segments)
  /^https?:\/\/(www\.)?disposalgrid\.com\/[a-z-]+\/[a-z-]+\/?$/i,
  
  // Exclude patterns that should NOT be considered old:
  // - /dispose-of/* (new pattern)
  // - /facility/* (facility pages)
  // - /events/* (events pages)
  // - /search, /materials, /business (main pages)
];

// Patterns to exclude (these are NOT old)
const EXCLUDE_PATTERNS = [
  /\/dispose-of\//i,
  /\/facility\//i,
  /\/events\//i,
  /\/search/i,
  /\/materials/i,
  /\/business/i,
  /\/add-facility/i,
  /\/api\//i,
];

/**
 * Check if URL matches old pattern
 */
function isOldPattern(url) {
  // First check if it should be excluded
  for (const pattern of EXCLUDE_PATTERNS) {
    if (pattern.test(url)) {
      return false;
    }
  }

  // Then check if it matches old patterns
  for (const pattern of OLD_PATTERNS) {
    if (pattern.test(url)) {
      return true;
    }
  }

  return false;
}

/**
 * Main function
 */
function main() {
  console.log('🔍 Filter Old URL Patterns\n');

  // Check input file
  if (!fs.existsSync(INPUT_FILE)) {
    console.error(`❌ Error: ${INPUT_FILE} not found!\n`);
    console.log('Create a file called extracted-urls.txt with one URL per line.\n');
    console.log('You can get this from:');
    console.log('  1. Google Search Console export');
    console.log('  2. Sitemap extraction');
    console.log('  3. Manual collection\n');
    return;
  }

  // Read URLs
  const content = fs.readFileSync(INPUT_FILE, 'utf-8');
  const urls = content
    .split('\n')
    .map(line => line.trim())
    .filter(line => line && !line.startsWith('#'));

  if (urls.length === 0) {
    console.error('❌ No URLs found in input file!');
    return;
  }

  console.log(`📋 Found ${urls.length} URLs to process\n`);

  // Filter URLs
  const oldUrls = [];
  const newUrls = [];

  for (const url of urls) {
    if (isOldPattern(url)) {
      oldUrls.push(url);
      console.log(`❌ OLD: ${url}`);
    } else {
      newUrls.push(url);
    }
  }

  console.log('\n📊 Results:');
  console.log(`   Total URLs: ${urls.length}`);
  console.log(`   Old pattern URLs: ${oldUrls.length}`);
  console.log(`   New pattern URLs: ${newUrls.length}\n`);

  // Save results
  if (oldUrls.length > 0) {
    fs.writeFileSync(OUTPUT_OLD, oldUrls.join('\n'));
    console.log(`💾 Old URLs saved to: ${OUTPUT_OLD}`);
    
    // Show examples
    console.log('\n📝 Examples of old URLs found:');
    oldUrls.slice(0, 10).forEach((url, i) => {
      console.log(`   ${i + 1}. ${url}`);
    });
    if (oldUrls.length > 10) {
      console.log(`   ... and ${oldUrls.length - 10} more`);
    }
  } else {
    console.log('✅ No old URL patterns found!');
  }

  if (newUrls.length > 0) {
    fs.writeFileSync(OUTPUT_NEW, newUrls.join('\n'));
    console.log(`\n💾 New URLs saved to: ${OUTPUT_NEW}`);
  }

  // Next steps
  if (oldUrls.length > 0) {
    console.log('\n📋 Next Steps:');
    console.log('   1. Review old-urls-found.txt');
    console.log('   2. Check which ones return 404:');
    console.log('      cp old-urls-found.txt urls-to-check.txt');
    console.log('      node scripts/check-404-urls.js');
    console.log('   3. Submit for deindexing:');
    console.log('      - Google Search Console: Removals → Temporary Removals');
    console.log('      - Bing Webmaster Tools: URL Removal → Block URLs');
    console.log('      - IndexNow API: node scripts/remove-urls-indexnow.js\n');
  }
}

// Run the script
main();
