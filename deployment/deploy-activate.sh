#!/bin/bash
set -euo pipefail
release="${1:?Specify release directory}"
case "$release" in /var/www/johnvarelix.com/releases/*) ;; *) exit 2;; esac
test -f "$release/server.js"
install -d -o johnvarelix -g johnvarelix -m 750 "$release/.next/cache"
ln -sfn "$release" /var/www/johnvarelix.com/current
cat > /etc/systemd/system/johnvarelix.service <<'SERVICE'
[Unit]
Description=JOHN VARELIX storefront
After=network.target
[Service]
Type=simple
User=johnvarelix
Group=johnvarelix
WorkingDirectory=/var/www/johnvarelix.com/current
Environment=NODE_ENV=production
Environment=HOSTNAME=127.0.0.1
Environment=PORT=3209
Environment=SITE_DATA_DIR=/var/lib/johnvarelix
Environment=NODE_OPTIONS=--max-old-space-size=384
ExecStart=/opt/johnvarelix/node/bin/node server.js
Restart=on-failure
RestartSec=5
UMask=0077
NoNewPrivileges=true
PrivateTmp=true
ProtectHome=true
ProtectSystem=strict
ReadWritePaths=/var/lib/johnvarelix /var/www/johnvarelix.com/current/.next/cache
MemoryMax=768M
TasksMax=128
[Install]
WantedBy=multi-user.target
SERVICE
cat > /etc/nginx/conf.d/johnvarelix.com.conf <<'NGINX'
server {
  listen 80;
  listen [::]:80;
  server_name johnvarelix.com www.johnvarelix.com;
  server_tokens off;
  location ^~ /.well-known/acme-challenge/ { root /var/www/johnvarelix.com/acme; try_files $uri =404; }
  location / { return 301 https://johnvarelix.com$request_uri; }
}
server {
  listen 443 ssl http2;
  listen [::]:443 ssl http2;
  server_name www.johnvarelix.com;
  server_tokens off;
  ssl_certificate /etc/letsencrypt/live/johnvarelix.com/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/johnvarelix.com/privkey.pem;
  ssl_protocols TLSv1.2 TLSv1.3;
  return 301 https://johnvarelix.com$request_uri;
}
server {
  listen 443 ssl http2;
  listen [::]:443 ssl http2;
  server_name johnvarelix.com;
  server_tokens off;
  ssl_certificate /etc/letsencrypt/live/johnvarelix.com/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/johnvarelix.com/privkey.pem;
  ssl_protocols TLSv1.2 TLSv1.3;
  ssl_session_cache shared:JohnVarelixTLS:5m;
  ssl_session_tickets off;
  include /etc/nginx/johnvarelix-realip.inc;
  access_log /var/log/nginx/johnvarelix.com.access.log;
  error_log /var/log/nginx/johnvarelix.com.error.log warn;
  client_max_body_size 8k;
  add_header X-Content-Type-Options nosniff always;
  add_header X-Frame-Options SAMEORIGIN always;
  add_header Referrer-Policy strict-origin-when-cross-origin always;
  add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
  add_header Strict-Transport-Security "max-age=31536000" always;
  gzip on;
  gzip_types text/css application/javascript application/json application/xml text/plain image/svg+xml;
  location ^~ /.well-known/acme-challenge/ { root /var/www/johnvarelix.com/acme; try_files $uri =404; }
  location ~ /\. { deny all; }
  location / {
    proxy_pass http://127.0.0.1:3209;
    proxy_http_version 1.1;
    proxy_set_header Host johnvarelix.com;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $remote_addr;
    proxy_set_header X-Forwarded-Proto https;
    proxy_set_header Connection "";
    proxy_read_timeout 60s;
  }
}
NGINX
curl -fSs https://www.cloudflare.com/ips-v4 -o /tmp/johnvarelix-cf-ipv4
curl -fSs https://www.cloudflare.com/ips-v6 -o /tmp/johnvarelix-cf-ipv6
{ awk '{print "set_real_ip_from " $0 ";"}' /tmp/johnvarelix-cf-ipv4; awk '{print "set_real_ip_from " $0 ";"}' /tmp/johnvarelix-cf-ipv6; echo 'real_ip_header CF-Connecting-IP;'; echo 'real_ip_recursive on;'; } > /etc/nginx/johnvarelix-realip.inc
systemctl daemon-reload
systemctl enable --now johnvarelix
systemctl restart johnvarelix
for i in $(seq 1 20); do if curl -fsS http://127.0.0.1:3209/api/auth/me >/dev/null; then break; fi; sleep 1; done
curl -fsS http://127.0.0.1:3209/api/auth/me
nginx -t
systemctl reload nginx
systemctl is-active johnvarelix
