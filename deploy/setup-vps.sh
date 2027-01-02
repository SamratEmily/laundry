#!/usr/bin/env bash
set -euo pipefail

DOMAIN="afrinlaundry.com"
WWW_DOMAIN="www.afrinlaundry.com"
OLD_DOMAIN="afrinlaundry.samratemily.com"
WEB_ROOT="/var/www/${DOMAIN}"
NGINX_AVAIL="/etc/nginx/sites-available/${DOMAIN}"
NGINX_ENABLED="/etc/nginx/sites-enabled/${DOMAIN}"

if [ "$(id -u)" -ne 0 ]; then
  IFS= read -r SUDO_PASS || true
  run_sudo() {
    printf '%s\n' "${SUDO_PASS}" | sudo -S -p '' "$@"
  }
  run_sudo_tee() {
    local target="$1"
    local tmpfile
    tmpfile=$(mktemp)
    cat > "${tmpfile}"
    run_sudo cp "${tmpfile}" "${target}"
    rm -f "${tmpfile}"
  }
else
  run_sudo() {
    "$@"
  }
  run_sudo_tee() {
    cat > "$1"
  }
fi

echo "==> Ensuring web root ${WEB_ROOT} exists and is writable by $(id -un)..."
run_sudo mkdir -p "${WEB_ROOT}"
run_sudo chown -R "$(id -un):$(id -gn)" "${WEB_ROOT}"

# Only write the base Nginx config if it does not exist yet (so we don't clobber Certbot SSL blocks)
if [ ! -f "${NGINX_AVAIL}" ]; then
  echo "==> Creating Nginx config at ${NGINX_AVAIL}..."
  run_sudo_tee "${NGINX_AVAIL}" <<'EOF'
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
  run_sudo ln -sf "${NGINX_AVAIL}" "${NGINX_ENABLED}"
fi

echo "==> Testing and reloading Nginx..."
run_sudo nginx -t
run_sudo systemctl reload nginx

# Attempt automatic Let's Encrypt SSL provisioning once DNS points to this server
if ! run_sudo test -f "/etc/letsencrypt/live/${DOMAIN}/fullchain.pem"; then
  if command -v certbot >/dev/null 2>&1; then
    RESOLVED_IP=$(dig +short @1.1.1.1 "${DOMAIN}" A 2>/dev/null | head -n 1 || true)
    if [ -z "${RESOLVED_IP}" ]; then
      RESOLVED_IP=$(getent ahostsv4 "${DOMAIN}" 2>/dev/null | awk 'NR==1{print $1}' || true)
    fi
    if [ -n "${RESOLVED_IP}" ]; then
      echo "==> DNS for ${DOMAIN} resolves to ${RESOLVED_IP}. Requesting SSL certificate via Certbot..."
      if run_sudo certbot --nginx \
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
if run_sudo test -f "/etc/letsencrypt/live/${DOMAIN}/fullchain.pem" && [ -f "/etc/nginx/sites-available/${OLD_DOMAIN}" ]; then
  if ! grep -q "return 301 https://${DOMAIN}" "/etc/nginx/sites-available/${OLD_DOMAIN}"; then
    echo "==> Updating ${OLD_DOMAIN} to 301-redirect to https://${DOMAIN}..."
    if run_sudo test -f "/etc/letsencrypt/live/${OLD_DOMAIN}/fullchain.pem"; then
      run_sudo_tee "/etc/nginx/sites-available/${OLD_DOMAIN}" <<'EOF'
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
      run_sudo nginx -t && run_sudo systemctl reload nginx
    fi
  fi
fi

echo "==> VPS setup complete for ${DOMAIN}."
