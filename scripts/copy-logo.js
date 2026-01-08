#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Copy logo from UI package to landing-web public folder
const sourceLogo = path.join(__dirname, '../packages/ui/src/assets/brand/logo.png');
const destLogo = path.join(__dirname, '../apps/landing-web/public/logo.png');

if (fs.existsSync(sourceLogo)) {
  // Ensure public directory exists
  const publicDir = path.dirname(destLogo);
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }
  
  fs.copyFileSync(sourceLogo, destLogo);
  console.log('✓ Logo copied to landing-web/public/logo.png');
} else {
  console.error('✗ Logo not found at:', sourceLogo);
  process.exit(1);
}

