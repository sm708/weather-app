#!/usr/bin/env sh
set -e
npm run build
cd dist
git init
git add -A
git commit -m "Deploy weather app"
# Replace YOUR_USERNAME and weather-app-starter below.
git push -f git@github.com:YOUR_USERNAME/weather-app-starter.git HEAD:gh-pages
cd -
