#!/bin/bash

# Helper script to add shadcn/ui components
# Usage: ./scripts/add-component.sh <component-name>

if [ -z "$1" ]; then
  echo "Usage: ./scripts/add-component.sh <component-name>"
  echo "Example: ./scripts/add-component.sh input"
  exit 1
fi

cd "$(dirname "$0")/.."
npx shadcn-ui@latest add "$1"

