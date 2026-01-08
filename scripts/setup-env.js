#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const apps = ['patient-web', 'hospital-web', 'fleet-web', 'driver-pwa', 'admin-web'];

console.log('Setting up SevaLink Frontend environment files...\n');

apps.forEach((app) => {
  const examplePath = path.join('apps', app, '.env.example');
  const localPath = path.join('apps', app, '.env.local');

  if (fs.existsSync(examplePath)) {
    if (!fs.existsSync(localPath)) {
      fs.copyFileSync(examplePath, localPath);
      console.log(`✓ Created apps/${app}/.env.local`);
    } else {
      console.log(`⚠ apps/${app}/.env.local already exists, skipping...`);
    }
  }
});

console.log('\nSetup complete! Please edit the .env.local files with your actual values.');
console.log('See SETUP.md for details on what values to fill in.');


