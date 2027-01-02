#!/usr/bin/env bash
set -euo pipefail

DOMAIN="afrinlaundry.com"
WWW_DOMAIN="www.afrinlaundry.com"
OLD_DOMAIN="afrinlaundry.samratemily.com"
WEB_ROOT="/var/www/${DOMAIN}"
NGINX_AVAIL="/etc/nginx/sites-available/${DOMAIN}"
NGINX_ENABLED="/etc/nginx/sites-enabled/${DOMAIN}"

SUDO=""
if [ "$(id -u)" -ne 0 ]; then
  SUDO="sudo"
fi

echo "==> Ensuring web root ${WEB_ROOT} exists..."
$SUDO mkdir -p "${WEB_ROOT}"

# Only write the base Nginx config if it does not exist yet (so we don't clobber Certbot SSL blocks)
if [ ! -f "${NGINX_AVAIL}" ]; then
  echo "==> Creating Nginx config at ${NGINX_AVAIL}..."
  $SUDO tee "${NGINX_AVAIL}" > /dev/null <<'EOF'
server {
    listen 80;
    listen [::]:80;
    server_name afrinlaundry.com www.afrinlaundry.com;

    root /var/www/afrinlaundry.com;
    index index.html;

    # Security headers
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_proxied any;
    gzip_comp_level 6;
    gzip_types text/plain text/css text/xml application/json application/javascript application/xml+rss image/svg+xml application/manifest+json;

    # Never cache service worker, manifest, or HTML entry point
    location ~* ^/(index\.html|sw\.js|registerSW\.js|manifest\.webmanifest)$ {
        add_header Cache-Control "no-cache, no-store, must-revalidate";
        expires 0;
    }

    # Long-term cache for fingerprinted Vite assets
    location /assets/ {
        add_header Cache-Control "public, max-age=31536000, immutable";
        try_files $uri =404;
    }

    # SPA fallback
    location / {
        try_files $uri $uri/ /index.html;
    }
}
EOF
else
  echo "==> Nginx config ${NGINX_AVAIL} already exists, preserving it."
fi

if [ ! -L "${NGINX_ENABLED}" ]; then
  echo "==> Enabling Nginx site ${DOMAIN}..."
  $SUDO ln -sf "${NGINX_AVAIL}" "${NGINX_ENABLED}"
fi

echo "==> Testing and reloading Nginx..."
$SUDO nginx -t
$SUDO systemctl reload nginx

# Attempt automatic Let's Encrypt SSL provisioning once DNS points to this server
if [ ! -f "/etc/letsencrypt/live/${DOMAIN}/fullchain.pem" ]; then
  if command -v certbot >/dev/null 2>&1; then
    RESOLVED_IP=$(getent ahostsv4 "${DOMAIN}" 2>/dev/null | awk 'NR==1{print $1}' || true)
    if [ -n "${RESOLVED_IP}" ]; then
      echo "==> DNS for ${DOMAIN} resolves to ${RESOLVED_IP}. Requesting SSL certificate via Certbot..."
      if $SUDO certbot --nginx \
        -d "${DOMAIN}" -d "${WWW_DOMAIN}" \
        --non-interactive --agree-tos --register-unsafely-without-email --redirect; then
        echo "==> SSL certificate issued successfully for ${DOMAIN}!"
      else
        echo "::warning::Certbot could not issue SSL yet (check DNS propagation or Cloudflare proxy mode)."
      fi
    else
      echo "::warning::DNS for ${DOMAIN} does not resolve yet. Skipping Certbot until A record is added."
    fi
  else
    echo "::warning::certbot not installed on VPS. Skipping automatic SSL."
  fi
else
  echo "==> SSL certificate already exists for ${DOMAIN}."
fi

# Once SSL is active on afrinlaundry.com, redirect old subdomain if present
if [ -f "/etc/letsencrypt/live/${DOMAIN}/fullchain.pem" ] && [ -f "/etc/nginx/sites-available/${OLD_DOMAIN}" ]; then
  if ! grep -q "return 301 https://${DOMAIN}" "/etc/nginx/sites-available/${OLD_DOMAIN}"; then
    echo "==> Updating ${OLD_DOMAIN} to 301-redirect to https://${DOMAIN}..."
    if [ -f "/etc/letsencrypt/live/${OLD_DOMAIN}/fullchain.pem" ]; then
      $SUDO tee "/etc/nginx/sites-available/${OLD_DOMAIN}" > /dev/null <<'EOF'
server {
    listen 80;
    listen [::]:80;
    server_name afrinlaundry.samratemily.com;
    return 301 https://afrinlaundry.com$request_uri;
}

server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name afrinlaundry.samratemily.com;

    ssl_certificate /etc/letsencrypt/live/afrinlaundry.samratemily.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/afrinlaundry.samratemily.com/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;

    return 301 https://afrinlaundry.com$request_uri;
}
EOF
      $SUDO nginx -t && $SUDO systemctl reload nginx
    fi
  fi
fi

echo "==> VPS setup complete for ${DOMAIN}."
