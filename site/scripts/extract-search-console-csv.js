/**
 * Extract URLs from Google Search Console CSV export
 * This helps process the CSV files you download from Search Console
 * 
 * Usage:
 * 1. Export pages from Google Search Console as CSV
 * 2. Save the CSV file in this directory
 * 3. Run: node scripts/extract-search-console-csv.js your-export.csv
 * 4. URLs will be saved to 'extracted-urls.txt'
 */

const fs = require('fs');
const path = require('path');

/**
 * Parse CSV file and extract URLs
 */
function extractUrlsFromCsv(csvPath) {
  const content = fs.readFileSync(csvPath, 'utf-8');
  const lines = content.split('\n');
  
  const urls = [];
  let urlColumnIndex = -1;

  // Process each line
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    // Parse CSV (handle quoted fields)
    const fields = line.match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g) || [];
    const cleanFields = fields.map(f => f.replace(/^"|"$/g, '').trim());

    // First line is header
    if (i === 0) {
      // Find the URL column
      urlColumnIndex = cleanFields.findIndex(
        (field) => 
          field.toLowerCase().includes('url') || 
          field.toLowerCase().includes('page')
      );
      
      if (urlColumnIndex === -1) {
        console.error('❌ Could not find URL column in CSV');
        console.log('   Available columns:', cleanFields);
        process.exit(1);
      }
      
      console.log(`✅ Found URL column: "${cleanFields[urlColumnIndex]}" (index ${urlColumnIndex})`);
      continue;
    }

    // Extract URL from the identified column
    if (cleanFields[urlColumnIndex]) {
      const url = cleanFields[urlColumnIndex].trim();
      if (url.startsWith('http')) {
        urls.push(url);
      }
    }
  }

  return urls;
}

/**
 * Main function
 */
function main() {
  console.log('📊 Google Search Console CSV Extractor\n');

  // Get CSV file path from command line
  const csvPath = process.argv[2];

  if (!csvPath) {
    console.error('❌ Error: No CSV file specified!\n');
    console.log('Usage:');
    console.log('  node scripts/extract-search-console-csv.js <csv-file>\n');
    console.log('Example:');
    console.log('  node scripts/extract-search-console-csv.js search-console-export.csv\n');
    console.log('Steps:');
    console.log('  1. Go to Google Search Console');
    console.log('  2. Navigate to Pages → Not found (404)');
    console.log('  3. Click Export → Download CSV');
    console.log('  4. Run this script with the downloaded CSV file');
    process.exit(1);
  }

  if (!fs.existsSync(csvPath)) {
    console.error(`❌ Error: File not found: ${csvPath}`);
    process.exit(1);
  }

  console.log(`📂 Reading: ${csvPath}\n`);

  // Extract URLs
  const urls = extractUrlsFromCsv(csvPath);

  if (urls.length === 0) {
    console.error('❌ No URLs found in CSV file!');
    process.exit(1);
  }

  console.log(`\n✅ Extracted ${urls.length} URLs\n`);

  // Show first few URLs as preview
  console.log('Preview (first 5 URLs):');
  urls.slice(0, 5).forEach((url, i) => {
    console.log(`  ${i + 1}. ${url}`);
  });
  if (urls.length > 5) {
    console.log(`  ... and ${urls.length - 5} more`);
  }

  // Save to file
  const outputFile = 'extracted-urls.txt';
  fs.writeFileSync(outputFile, urls.join('\n'));
  console.log(`\n💾 Saved to: ${outputFile}`);

  // Provide next steps
  console.log('\n📋 Next Steps:');
  console.log('  1. Review the extracted URLs in extracted-urls.txt');
  console.log('  2. Check which ones return 404:');
  console.log('     cp extracted-urls.txt urls-to-check.txt');
  console.log('     node scripts/check-404-urls.js');
  console.log('  3. Submit 404 URLs for deindexing:');
  console.log('     node scripts/remove-urls-indexnow.js');
  console.log('');
}

// Run the script
main();
