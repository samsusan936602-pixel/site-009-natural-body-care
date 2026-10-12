#!/bin/bash
set -euo pipefail
install -d -m 755 /opt/johnvarelix /var/www/johnvarelix.com/releases /var/www/johnvarelix.com/acme
if ! id johnvarelix >/dev/null 2>&1; then useradd --system --home-dir /var/lib/johnvarelix --shell /sbin/nologin johnvarelix; fi
install -d -o johnvarelix -g johnvarelix -m 700 /var/lib/johnvarelix
if [ ! -x /opt/johnvarelix/node/bin/node ]; then
  cd /opt/johnvarelix
  curl -fSsO https://nodejs.org/dist/v24.16.0/node-v24.16.0-linux-x64.tar.xz
  curl -fSsO https://nodejs.org/dist/v24.16.0/SHASUMS256.txt
  grep ' node-v24.16.0-linux-x64.tar.xz$' SHASUMS256.txt | sha256sum -c -
  tar -xf node-v24.16.0-linux-x64.tar.xz
  ln -s node-v24.16.0-linux-x64 node
fi
cat > /etc/nginx/conf.d/johnvarelix.com.conf <<'NGINX'
server {
  listen 80;
  listen [::]:80;
  server_name johnvarelix.com www.johnvarelix.com;
  location ^~ /.well-known/acme-challenge/ { root /var/www/johnvarelix.com/acme; try_files $uri =404; }
  location / { return 503; }
}
NGINX
nginx -t
systemctl reload nginx
/opt/certbot/bin/certbot certonly --webroot -w /var/www/johnvarelix.com/acme -d johnvarelix.com -d www.johnvarelix.com --email lisahdhgdhdh5363627@gmail.com --agree-tos --non-interactive --keep-until-expiring
/opt/johnvarelix/node/bin/node -v
