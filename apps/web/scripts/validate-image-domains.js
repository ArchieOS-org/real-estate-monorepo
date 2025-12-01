#!/usr/bin/env node

/**
 * Build-time validation script for Next.js image domains
 * Checks next.config.js for required image domains and warns if missing
 * 
 * Usage: node scripts/validate-image-domains.js
 */

const fs = require('fs');
const path = require('path');

const CONFIG_FILE = path.join(__dirname, '../next.config.js');
const KNOWN_DOMAINS = [
  'lh3.googleusercontent.com',
  'firebasestorage.googleapis.com',
  'sakeohyxietmvdzfvzjq.supabase.co',
  'img.chime.me'
];

/**
 * Extract domains from next.config.js
 */
function extractImageDomains() {
  try {
    const configContent = fs.readFileSync(CONFIG_FILE, 'utf8');
    const domainsMatch = configContent.match(/domains:\s*\[([^\]]+)\]/);
    
    if (!domainsMatch) {
      return [];
    }

    const domainsString = domainsMatch[1];
    const domains = domainsString
      .split(',')
      .map(d => d.trim().replace(/['"]/g, ''))
      .filter(d => d.length > 0);

    return domains;
  } catch (error) {
    console.error('Error reading next.config.js:', error.message);
    return [];
  }
}

/**
 * Extract image URLs from database queries or data files
 * This is a simple implementation - can be enhanced to scan actual data
 */
function findImageUrls() {
  const imageUrls = new Set();
  
  // Common image URL patterns to check
  const patterns = [
    /https?:\/\/([^\/\s"']+)/g,
    /img\.chime\.me/g,
    /supabase\.co/g,
    /googleusercontent\.com/g,
    /firebasestorage\.googleapis\.com/g
  ];

  // Check if there's a way to extract from database
  // For now, we'll use known domains
  KNOWN_DOMAINS.forEach(domain => {
    imageUrls.add(domain);
  });

  return Array.from(imageUrls);
}

/**
 * Main validation function
 */
function validateImageDomains() {
  console.log('🔍 Validating image domains in next.config.js...\n');

  const configuredDomains = extractImageDomains();
  const foundDomains = findImageUrls();

  if (configuredDomains.length === 0) {
    console.warn('⚠️  Warning: No image domains found in next.config.js');
    console.log('   Make sure your next.config.js has an images.domains array\n');
    return false;
  }

  console.log(`✅ Found ${configuredDomains.length} configured domain(s):`);
  configuredDomains.forEach(domain => {
    console.log(`   - ${domain}`);
  });

  // Check for missing domains
  const missingDomains = foundDomains.filter(domain => !configuredDomains.includes(domain));

  if (missingDomains.length > 0) {
    console.warn(`\n⚠️  Warning: Found ${missingDomains.length} domain(s) that may need to be added:`);
    missingDomains.forEach(domain => {
      console.warn(`   - ${domain}`);
    });
    console.log('\n💡 To fix, add these domains to next.config.js:');
    console.log('   images: {');
    console.log('     domains: [');
    [...new Set([...configuredDomains, ...missingDomains])].forEach(domain => {
      console.log(`       '${domain}',`);
    });
    console.log('     ],');
    console.log('   }');
    return false;
  }

  console.log('\n✅ All image domains are properly configured!');
  return true;
}

// Run validation
if (require.main === module) {
  const isValid = validateImageDomains();
  process.exit(isValid ? 0 : 1);
}

module.exports = { validateImageDomains, extractImageDomains };

