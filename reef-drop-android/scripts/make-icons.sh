#!/bin/sh
# Renders icon-src art to assets/*.png with headless Chrome, then generates Android icons and splash.
set -e
cd "$(dirname "$0")/.."
TMP=$(mktemp -d)
node icon-src/parts.js "$TMP"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
for f in icon-background icon-foreground icon-only splash; do
  size=1024; [ $f = splash ] && size=2732
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --default-background-color=00000000 \
    --window-size=$size,$size --screenshot="assets/$f.png" "file://$TMP/$f.html" 2>/dev/null
done
cp assets/splash.png assets/splash-dark.png
npx -y -p node@24 -p @capacitor/assets -- capacitor-assets generate --android \
  --iconBackgroundColor '#04283a' --splashBackgroundColor '#04283a' --splashBackgroundColorDark '#04283a'
