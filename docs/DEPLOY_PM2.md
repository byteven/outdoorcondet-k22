# Deploy OutdoorCondet ke Server dengan PM2

Panduan ini menjalankan seluruh aplikasi di satu server Linux memakai PM2:

- `outdoorcondet-web` — HTTP server (`php artisan serve`)
- `outdoorcondet-scheduler` — penjadwal Laravel (`rentals:cancel-expired-payments` tiap menit)

Queue worker tidak dijalankan karena aplikasi menggunakan `QUEUE_CONNECTION=sync`
dan belum ada job `ShouldQueue`/`dispatch()`. Lihat bagian "Mengaktifkan Queue"
jika nanti dibutuhkan.

> Untuk trafik production besar, ganti `php artisan serve` dengan Nginx + PHP-FPM
> (PM2 tetap boleh dipakai untuk scheduler/queue). Konfigurasi PM2-only di bawah
> cukup untuk demo/VPS kecil.

---

## 1. Prasyarat server

- Linux (VPS, Proot, atau WSL)
- PHP 8.3+ (disarankan 8.4) dengan ekstensi:
  `pdo_mysql`, `mbstring`, `openssl`, `fileinfo`, `gd`, `exif`, `intl`, `bcmath`, `zip`, `pcntl`
- Composer 2
- Node.js 22 + npm (untuk build frontend)
- MySQL 8 / MariaDB
- PM2: `npm install -g pm2`

Cek cepat:

```bash
php -v
php -m
composer -V
node -v
mysql --version
pm2 -v
```

---

## 2. Ambil kode & dependency

```bash
git clone <repo-url> /var/www/outdoorcondet
cd /var/www/outdoorcondet
```

```bash
composer install --no-dev --optimize-autoloader --no-interaction
npm ci
npm run build
```

`public/build` masuk `.gitignore`, jadi **wajib** di-build di server (atau upload
folder `public/build` hasil build lokal). Tanpa `public/build/manifest.json`
halaman akan 500 dengan error `Vite manifest not found`.

---

## 3. Buat database & konfigurasi `.env`

Buat database (contoh):

```bash
mysql -u root -p -e "CREATE DATABASE outdoorcondet CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
```

Salin `.env.example` lalu sesuaikan:

```bash
cp .env.example .env
php artisan key:generate
```

Isi penting untuk server:

```env
APP_NAME=OutdoorCondet
APP_ENV=production
APP_KEY=...                # hasil php artisan key:generate
APP_DEBUG=false
APP_URL=http://IP_ATAU_DOMAIN_SERVER

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=outdoorcondet
DB_USERNAME=outdoorcondet
DB_PASSWORD=password_db

SESSION_DRIVER=file
CACHE_STORE=file
QUEUE_CONNECTION=sync

FILESYSTEM_DISK=local
PUBLIC_FILESYSTEM_DISK=public
PRIVATE_FILESYSTEM_DISK=local

# Media lokal di server ini (tanpa server media/tunnel eksternal):
# kosongkan atau comment MEDIA_BASE_URL, PRIVATE_MEDIA_BASE_URL, MEDIA_SERVICE_TOKEN
# MEDIA_BASE_URL=
# PRIVATE_MEDIA_BASE_URL=
# MEDIA_SERVICE_TOKEN=

LOG_CHANNEL=stack
LOG_STACK=single
LOG_LEVEL=warning
```

Jangan menyalin `.env` lokal berisi kredensial lama ke server. Pastikan `.env`
tidak ikut ter-commit.

Jalankan migrasi:

```bash
php artisan migrate --force
# kalau butuh akun & data contoh/demo:
# php artisan db:seed --force
```

---

## 4. Permission & storage

```bash
mkdir -p \
  storage/app/public \
  storage/app/private \
  storage/framework/cache/data \
  storage/framework/sessions \
  storage/framework/views \
  storage/logs \
  bootstrap/cache

chmod -R 775 storage bootstrap/cache
php artisan storage:link
```

Jika user PM2 berbeda dari pemilik file:

```bash
chown -R $USER:$USER storage bootstrap/cache
```

---

## 5. Optimasi Laravel

```bash
php artisan optimize:clear
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

Penting: **setiap kali `.env` diubah**, jalankan ulang:

```bash
php artisan optimize:clear
php artisan config:cache
```

Kalau `route:cache` gagal karena ada closure route, lewati `route:cache` dan
cukup `config:cache` + `view:cache`.

---

## 6. Jalankan PM2

`ecosystem.config.cjs` sudah disiapkan:

- `APP_ENV`/`APP_DEBUG` tidak di-override oleh PM2; nilainya mengikuti `.env`.
  Ini mencegah kebingungan ketika `.env` diubah tetapi terlihat tidak berpengaruh.
- Host/port web bisa diatur lewat env `WEB_HOST` dan `PORT`:
  ```bash
  WEB_HOST=0.0.0.0 PORT=8000 pm2 start ecosystem.config.cjs
  ```
- Jika memakai reverse proxy Nginx, bind ke localhost:
  ```bash
  WEB_HOST=127.0.0.1 PORT=8000 pm2 start ecosystem.config.cjs
  ```

Perintah umum:

```bash
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup
```

Cek status & log:

```bash
pm2 list
pm2 logs outdoorcondet-web --lines 100
pm2 logs outdoorcondet-scheduler --lines 100
```

Akses langsung: `http://IP_SERVER:8000` (pastikan firewall/security group membuka
port 8000). Atau pasang Nginx sebagai reverse proxy ke `127.0.0.1:8000`.

### Opsional: Nginx reverse proxy

```nginx
server {
    listen 80;
    server_name domain-anda.com;

    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### Opsional: scheduler via cron (alternatif PM2)

Kalau tidak ingin scheduler berjalan di PM2 (log `Tidak ada rental kedaluwarsa.`
akan muncul tiap menit), hapus app `outdoorcondet-scheduler` dari
`ecosystem.config.cjs` lalu tambahkan cron:

```cron
* * * * * cd /var/www/outdoorcondet && php artisan schedule:run >> /dev/null 2>&1
```

---

## 7. Update / deploy ulang

```bash
git pull
composer install --no-dev --optimize-autoloader --no-interaction
npm ci
npm run build
php artisan migrate --force
php artisan optimize:clear
php artisan config:cache
php artisan route:cache
php artisan view:cache
pm2 reload ecosystem.config.cjs --update-env
```

---

## 8. Akses publik via Vercel (reverse proxy)

Project ini sudah terhubung ke Vercel dengan domain
`https://outdoorcondet.vercel.app`. Konfigurasi `vercel.json` sekarang
menjadikan Vercel sebagai **reverse proxy** ke Tailscale Funnel
(`https://localhost-0.tail7f21bf.ts.net:10000`), bukan lagi menjalankan
Laravel serverless.

Konsekuensinya:

- Laravel, database, session, upload, dan media sepenuhnya berjalan di server
  PM2/Tailscale.
- Vercel hanya meneruskan request/response; build frontend tetap di server
  (`npm run build`), sehingga `public/build` harus selalu update di server.
- Tailscale Funnel harus selalu aktif. Kalau server/Funnel mati, domain Vercel
  akan mengembalikan 502.

### `.env` server untuk mode Vercel

```env
APP_URL=https://outdoorcondet.vercel.app

SESSION_DRIVER=file
SESSION_DOMAIN=null
SESSION_SECURE_COOKIE=true

CACHE_STORE=file
QUEUE_CONNECTION=sync

# Media lokal relatif (/storage/...) agar ikut melewati proxy Vercel
# MEDIA_BASE_URL=
# PRIVATE_MEDIA_BASE_URL=
```

Setelah mengubah `.env`:

```bash
php artisan config:clear
php artisan config:cache
pm2 restart ecosystem.config.cjs --update-env
```

`AppServiceProvider` memaksa root URL mengikuti `APP_URL` saat request HTTP,
sehingga redirect login dan URL absolut tetap memakai domain Vercel walaupun
request dari Vercel membawa host Funnel.

### Catatan Vercel

- Pastikan di Project Settings Vercel, **Framework Preset** tidak memaksa build
  lama. Pengaturan `framework`, `installCommand`, `buildCommand`, dan
  `outputDirectory` di `vercel.json` sudah mengarahkan Vercel ke mode proxy
  tanpa build.
- Semua environment variable Laravel lama di dashboard Vercel (mis. `APP_KEY`,
  `APP_ENV`, `APP_DEBUG`, `APP_URL`, `DB_*`, `SESSION_*`, `CACHE_*`,
  `QUEUE_*`, `MAIL_*`, `FILESYSTEM_*`, `MEDIA_*`) bisa dihapus. Runtime proxy
  tidak menjalankan kode Laravel dan tidak butuh build frontend. Jangan hapus
  variabel sistem bawaan Vercel (`VERCEL_*`); yang dihapus cukup variabel
  custom milik project. Setelah menghapus env, redeploy tidak wajib untuk
  membuat proxy tetap jalan, tapi aman dilakukan agar konfigurasi bersih.
- `api/index.php` dan folder `api/` sudah dihapus karena bukan lagi entrypoint
  serverless. Kalau perlu rollback ke mode serverless lama, kembalikan lewat
  `git revert` commit penghapusan ini lalu kembalikan `vercel.json` lama.
- Upload besar bisa terkena batas ukuran request proxy Vercel (sekitar 4,5 MB),
  sedangkan validasi aplikasi mengizinkan sampai 10 MB. Uji upload gambar/bukti
  pembayaran; jika gagal untuk file besar, turunkan batas validasi atau upload
  langsung ke server.

### Checklist verifikasi

```bash
curl -I https://outdoorcondet.vercel.app/
curl -I https://outdoorcondet.vercel.app/login
curl -I https://outdoorcondet.vercel.app/build/manifest.json
```

Lalu di browser: buka beranda, login, refresh halaman admin, logout, dan pastikan
tidak ada redirect ke host `localhost-0.tail7f21bf.ts.net`.

---

## 9. Troubleshooting 500

Lihat error asli dulu:

```bash
tail -n 100 storage/logs/laravel.log
pm2 logs outdoorcondet-web --lines 100
```

Penyebab umum:

1. **Database belum ada / belum dimigrasi**
   `SQLSTATE[HY000] [1049] Unknown database '...'` atau `Base table or view not found`.
   Buat database lalu `php artisan migrate --force`.

2. **Config cache masih menyimpan `.env` lama**
   Cek ada tidaknya `bootstrap/cache/config.php`. Jika ada, perubahan `.env`
   diabaikan sampai:
   ```bash
   php artisan config:clear
   php artisan config:cache
   ```

3. **`.env.production` ikut terbaca**
   Jika environment sistem punya `APP_ENV=production` dan file `.env.production`
   ada, Laravel memuat `.env.production` alih-alih `.env`. Hapus/rename file
   tersebut kalau tidak dipakai.

4. **Aset frontend belum di-build / manifest basi**
   Error `Vite manifest not found` atau `Unable to locate file in Vite manifest`.
   Jalankan `npm ci && npm run build`, pastikan `public/build/manifest.json` ada.

5. **Gambar/media 404 atau upload gagal**
   Pastikan `php artisan storage:link` sudah dijalankan dan variabel
   `MEDIA_BASE_URL`/`PRIVATE_MEDIA_BASE_URL` sudah dikosongkan bila memakai
   penyimpanan lokal. Jangan pakai URL `trycloudflare.com` yang bersifat sementara.

6. **Permission**
   `storage/` dan `bootstrap/cache/` harus bisa ditulis user yang menjalankan PM2.

7. **`PDO::connect(): This stream does not support SSL/crypto`**
   Error ini muncul saat koneksi MySQL mencoba SSL karena `MYSQL_ATTR_SSL_CA`
   masih ter-set (misalnya sisa konfigurasi Aiven/remote DB di `.env` atau
   `bootstrap/cache/config.php` yang lama). Untuk MySQL lokal, hapus/comment
   variabel tersebut di `.env`, lalu:
   ```bash
   php artisan config:clear
   php artisan config:cache
   ```
   Kalau error muncul di stack `DatabaseSessionHandler`, artinya
   `SESSION_DRIVER=database` ikut memicu query DB di setiap request. Set
   `SESSION_DRIVER=file` dan `CACHE_STORE=file` bila belum ingin bergantung
   pada database untuk session/cache.

   Pastikan juga tidak ada environment variable lama yang diekspor di shell/PM2:
   ```bash
   env | grep -E 'MYSQL_ATTR_SSL_CA|DB_|SESSION_|CACHE_'
   ```

---

## 10. Mengaktifkan Queue (opsional)

Saat ini tidak diperlukan. Jika nanti ada job antrean (misalnya email/thumbnail):

```env
QUEUE_CONNECTION=database
```

Pastikan tabel `jobs`, `job_batches`, `failed_jobs` sudah ada (migrasi default
Laravel), lalu tambahkan kembali app berikut di `ecosystem.config.cjs`:

```js
{
    name: 'outdoorcondet-queue',
    script: 'php',
    args: 'artisan queue:work --sleep=3 --tries=3 --max-time=3600 --no-interaction',
    interpreter: 'none',
    cwd: __dirname,
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '200M',
},
```

`--max-time=3600` membuat worker berhenti sengaja tiap 1 jam lalu di-restart
PM2 (normal). Jika restart terjadi sangat cepat dan berulang, cek
`pm2 logs outdoorcondet-queue` untuk error database/tabel `jobs`.
