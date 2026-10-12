#!/bin/bash
set -euo pipefail
install -d -m 700 /var/backups/johnvarelix
cat > /opt/johnvarelix/backup.py <<'PY'
import sqlite3, datetime, pathlib, os
os.umask(0o077)
root=pathlib.Path('/var/backups/johnvarelix')
target=root/('customers-'+datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%d-%H%M%S')+'.sqlite')
with sqlite3.connect('file:/var/lib/johnvarelix/customers.sqlite?mode=ro',uri=True) as source:
    with sqlite3.connect(str(target)) as output:
        source.backup(output)
        assert output.execute('PRAGMA integrity_check').fetchone()[0]=='ok'
for old in sorted(root.glob('customers-*.sqlite'))[:-14]:
    old.unlink()
print('Database backup completed')
PY
cat > /etc/systemd/system/johnvarelix-backup.service <<'SERVICE'
[Unit]
Description=Back up JOHN VARELIX customer database
[Service]
Type=oneshot
UMask=0077
ExecStart=/opt/certbot/bin/python /opt/johnvarelix/backup.py
SERVICE
cat > /etc/systemd/system/johnvarelix-backup.timer <<'TIMER'
[Unit]
Description=Daily JOHN VARELIX database backup
[Timer]
OnCalendar=*-*-* 03:30:00
RandomizedDelaySec=15m
Persistent=true
[Install]
WantedBy=timers.target
TIMER
cat > /etc/systemd/system/johnvarelix-cert-renew.service <<'SERVICE'
[Unit]
Description=Renew JOHN VARELIX HTTPS certificate
[Service]
Type=oneshot
ExecStart=/opt/certbot/bin/certbot renew --cert-name johnvarelix.com --quiet --deploy-hook "/usr/sbin/nginx -t && /usr/bin/systemctl reload nginx"
SERVICE
cat > /etc/systemd/system/johnvarelix-cert-renew.timer <<'TIMER'
[Unit]
Description=Check JOHN VARELIX certificate renewal twice daily
[Timer]
OnCalendar=*-*-* 02,14:15:00
RandomizedDelaySec=1h
Persistent=true
[Install]
WantedBy=timers.target
TIMER
systemctl daemon-reload
systemctl enable --now johnvarelix-backup.timer johnvarelix-cert-renew.timer
systemctl start johnvarelix-backup.service
