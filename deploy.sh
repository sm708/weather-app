
#!/usr/bin/env sh

set -e

# Build the Vue application
npm run build

# Open the compiled website folder
cd dist

# Create a deployment branch
git init
git checkout -B gh-pages
git add -A
git commit -m "Deploy Weather Watch"

# Publish the website to GitHub Pages
git push -f https://github.com/sm708/weather-app.git HEAD:gh-pages

cd -
