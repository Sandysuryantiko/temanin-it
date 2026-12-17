# Temanin IT - Landing Page

Landing page statis: HTML + Tailwind CSS + JavaScript. Di server hanya berjalan nginx (image kecil, tanpa Node).

## Struktur

```
public/
  index.html        konten halaman
  main.js           interaksi (terminal mengetik, parallax, "Masalahmu apa?", filter, slider, form WhatsApp)
  config.js         nomor WhatsApp dan Instagram
  testimonials.js   isi testimoni asli pelanggan
  favicon.svg
src/input.css       sumber Tailwind
tailwind.config.js  warna dan font brand
Dockerfile          build CSS lalu sajikan dengan nginx
nginx.conf
docker-compose.yml
```

## Yang WAJIB diisi sebelum online

1. **Nomor WhatsApp**: di `public/config.js`, isi `wa`.
   Format internasional tanpa `+` atau spasi, contoh `6281234567890`.
   Username Instagram juga diatur di file yang sama.
2. **Testimoni**: isi `public/testimonials.js` hanya dengan testimoni asli dan seizin pelanggan.
   Selama kosong, halaman menampilkan ajakan "jadi pelanggan pertama".
   Setiap testimoni bisa berisi nama, jenis layanan, detail masalah, hasil, dan beberapa foto
   (misalnya sebelum dan sesudah). Foto taruh di `public/img/testimoni/`. Contoh format ada di dalam file itu.
   Sebelum mengunggah foto: tutup nomor seri, layar yang berisi data pribadi, dan wajah orang, serta minta izin pelanggan.
3. Cek link Instagram (`@temaninit`) di bagian Kontak.

## Jalankan di komputer sendiri

```bash
npm install
npm run build                       # membuat public/style.css
python3 -m http.server -d public 8000
# buka http://localhost:8000
```

Saat mengedit tampilan, jalankan `npm run dev` di terminal lain agar CSS otomatis dibuat ulang.

Jika memakai ekstensi Live Server di VS Code, klik "Go Live": folder `.vscode/settings.json` sudah mengatur agar yang dibuka langsung isi folder `public`.
Saat ini `public/testimonials.js` berisi 2 contoh bertanda "Contoh tampilan". Ganti dengan data asli sebelum situs online, lalu hapus gambar `contoh-*.svg`.

## Push ke GitHub

```bash
git init
git add .
git commit -m "Landing page Temanin IT"
git branch -M main
git remote add origin git@github.com:USERNAME/temanin-it.git
git push -u origin main
```

Buat dulu repo kosong `temanin-it` di GitHub. Repo private tetap bisa dipakai Portainer (lihat catatan token di bawah).

## Deploy di Proxmox (Docker + Portainer)

**Opsi A: dari repo GitHub (disarankan, mudah update)**

1. Portainer, *Stacks*, *Add stack*, pilih **Repository**.
2. Isi URL repo dan branch `main`, *Compose path* `docker-compose.yml`.
   Untuk repo private, aktifkan *Authentication* dan pakai Personal Access Token GitHub (hak akses baca saja).
3. *Deploy the stack*. Portainer akan build image, lalu situs jalan di port `8080`.
4. Update situs: push ke GitHub, lalu di Portainer pilih *Pull and redeploy* (atau aktifkan *GitOps updates*).

**Opsi B: build manual di server**

```bash
git clone <url-repo> && cd temanin-it
docker compose up -d --build
```

## Hubungkan ke subdomain lewat Cloudflare

Pilih satu subdomain, misalnya `temanin.cocowsan.my.id`.

**Cara 1: Cloudflare Tunnel (paling aman, tidak perlu buka port di router)**

1. Cloudflare Zero Trust, *Networks*, *Tunnels*, buat tunnel, salin token.
2. Jalankan `cloudflared` di server (container terpisah, atau aktifkan blok `cloudflared` di `docker-compose.yml` dan set `TUNNEL_TOKEN` di *Environment variables* stack).
3. Tambahkan *Public Hostname*: subdomain `temanin`, domain `cocowsan.my.id`, service `http://web:80`
   (jika cloudflared tidak satu stack dengan situs: `http://IP-SERVER:8080`).
4. Cloudflare otomatis membuat DNS record dan HTTPS.

**Cara 2: DNS proxied ke reverse proxy yang sudah ada** (misalnya Nginx Proxy Manager)

1. Di DNS Cloudflare, buat record `A` `temanin` ke IP publik, status *Proxied*.
2. Di reverse proxy, arahkan host `temanin.cocowsan.my.id` ke `IP-SERVER:8080`.
3. Di Cloudflare SSL/TLS pakai mode *Full*.

## Catatan

- Font (Inter dan Space Grotesk) dimuat dari Google Fonts. Jika ingin tanpa pihak ketiga, unduh dan sajikan sendiri.
- Domain `cocowsan.my.id` terlihat oleh pengunjung. Jika ingin brand terpisah dari domain pribadi, pertimbangkan domain khusus Temanin IT nanti.
