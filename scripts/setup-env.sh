#!/bin/bash

# Setup script for SevaLink Frontend
# Creates .env.local files from .env.example files

echo "Setting up SevaLink Frontend environment files..."

# Create .env.local files for each app
for app in patient-web hospital-web fleet-web driver-pwa admin-web; do
  if [ -f "apps/$app/.env.example" ]; then
    if [ ! -f "apps/$app/.env.local" ]; then
      cp "apps/$app/.env.example" "apps/$app/.env.local"
      echo "✓ Created apps/$app/.env.local"
    else
      echo "⚠ apps/$app/.env.local already exists, skipping..."
    fi
  fi
done

echo ""
echo "Setup complete! Please edit the .env.local files with your actual values."
echo "See SETUP.md for details on what values to fill in."


