#!/bin/sh

# 1. Clear specific config file
rm -rf /usr/share/nginx/html/env-config.js
touch /usr/share/nginx/html/env-config.js

# 2. Read environment variable and write to JS object
echo "window.env = {" >> /usr/share/nginx/html/env-config.js
echo "  GEMINI_API_KEY: \"$GEMINI_API_KEY\"" >> /usr/share/nginx/html/env-config.js
echo "};" >> /usr/share/nginx/html/env-config.js

# 3. Start Nginx
nginx -g "daemon off;"
