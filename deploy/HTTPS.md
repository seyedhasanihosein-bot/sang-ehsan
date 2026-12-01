# HTTPS deployment

The application uses same-origin `/api` and `/uploads` URLs by default, so the same frontend build works over HTTP and HTTPS. Admin authentication uses a bearer token in local storage; this setup does not issue cookies. PM2 must set `TRUST_PROXY=1` because Nginx is the single trusted reverse proxy and forwards the original request scheme and client address.

## Before a domain is connected

Keep the port 80 `default_server` in `nginx-sang-ehsan.conf` enabled. Requests made directly to `http://89.44.240.160` continue to reach the application over HTTP. The domain-specific port 80 server redirects the domain to HTTPS once certificates are installed. No public TLS certificate is configured for the raw IP: standard Let's Encrypt HTTP/DNS validation issues certificates for domain names, so first point the domain's A record (and `www`, if used) at `89.44.240.160`.

## Enable HTTPS after DNS points to the server

1. Build and deploy the frontend/backend as usual. Set production `CLIENT_URL=https://sang-ehsan.com` (and use the corresponding `www` origin only if the frontend is served there) in the server environment. Ensure PM2 loads the updated `ecosystem.config.cjs` and restart it with the deployment's normal PM2 reload procedure. Confirm the app answers on `127.0.0.1:5000`.
2. Install Certbot and the Nginx plugin on the server. Create `/var/www/certbot`, and install `deploy/sang-ehsan-proxy-params.conf` as `/etc/nginx/snippets/sang-ehsan-proxy-params.conf`.
3. First install a temporary HTTP-only Nginx server for `sang-ehsan.com` and `www.sang-ehsan.com` with the ACME challenge webroot:

   ```nginx
   server {
       listen 80;
       listen [::]:80;
       server_name sang-ehsan.com www.sang-ehsan.com;
       location ^~ /.well-known/acme-challenge/ { root /var/www/certbot; }
       location / { include /etc/nginx/snippets/sang-ehsan-proxy-params.conf; proxy_pass http://sang_ehsan_node; }
   }
   ```

   Keep the IP `default_server` active alongside it. Test and reload Nginx with `nginx -t && systemctl reload nginx`.
4. Issue certificates for the names that resolve to this host (omit `www` if it has no DNS record):

   ```sh
   certbot certonly --webroot -w /var/www/certbot -d sang-ehsan.com -d www.sang-ehsan.com
   ```

5. Replace the temporary domain HTTP server with the domain HTTP redirect and TLS server from `deploy/nginx-sang-ehsan.conf`. Replace the sample domain everywhere if using another domain. Confirm certificate paths match Certbot's output. Keep the HTTP IP default server; do not redirect it to HTTPS.
6. Copy/reload the config and verify `nginx -t && systemctl reload nginx`. Check both `https://sang-ehsan.com` (including `/api/health`, admin login, and uploads) and `http://89.44.240.160`. Confirm Certbot renewal is scheduled (`certbot renew --dry-run`).

The TLS virtual host enables HSTS. Enable it only after HTTPS works for the domain and all intended subdomains, because browsers cache that policy. The HSTS header is not sent on the IP HTTP fallback.
