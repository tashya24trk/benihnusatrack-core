# BenihNusa Track 🌱🔗

**Sistem Sertifikasi Digital dan End-to-End Traceability Bibit Kelapa Sawit Berbasis Hyperledger Fabric**

BenihNusa Track adalah platform rantai pasok terdesentralisasi untuk menjamin keaslian benih unggul kelapa sawit, ketertelusuran sertifikasi per unit bibit (*per-seed serialization*), transparansi distribusi, hingga pencatatan titik koordinat GPS penanaman (*geo-tagging*) untuk mendukung kepatuhan standar **ISPO** dan **EUDR**.

---

## 🏗️ Arsitektur Sistem

Proyek ini disusun dalam struktur *monorepo* dengan tiga lapisan utama:

1. **`chaincode/` (Smart Contract — TypeScript):**
   - Berjalan di atas jaringan **Hyperledger Fabric v2.5.10** (`benihnusachannel`) dengan *state database* **CouchDB**.
   - Mengelola siklus hidup **Digital Passport** per *batch* dan serialisasi individual per unit bibit (`BATCH-2026-XXX-1`, dst.).
2. **`backend/` (REST API & Fabric Gateway — Node.js / Express / TypeScript):**
   - Menghubungkan aplikasi web dengan jaringan blockchain menggunakan **`@hyperledger/fabric-gateway`**.
   - Mengelola autentikasi JWT, manajemen persetujuan akun multi-aktor oleh Admin (**SQLite**), dan pembuatan **QR Code** publik.
3. **`frontend/` (Web Application — React / Vite / Tailwind CSS):**
   - Antarmuka dinamis berbasis peran (*Role-Based Dashboard*) untuk **Admin, Produsen, Regulator, Distributor, dan Farmer**.
   - Dilengkapi pratinjau peta lokasi lahan (*OpenStreetMap*), pengambilan koordinat GPS otomatis, serta halaman publik verifikasi **Digital Passport** tanpa login.

---

## 🔄 Alur Bisnis & Peran Aktor

- **Admin:** Memverifikasi dan menyetujui pendaftaran akun instansi/aktor sebelum dapat mengakses sistem.
- **Produsen:** Mendaftarkan *batch* pembibitan (kode *batch* & nomor seri per bibit otomatis dibuat sistem), menginput hasil uji mutu, serta mengajukan bibit terpilih ke Regulator untuk disertifikasi.
- **Regulator:** Memeriksa pengajuan sertifikasi per unit bibit, mengesahkan atau menolak kelayakan, dan menerbitkan **Nomor Sertifikat Resmi**.
- **Distributor:** Menerima bibit tersertifikasi dari Produsen dan mendistribusikannya secara berjenjang ke Farmer terdaftar.
- **Farmer:** Mencatat penanaman bibit di lahan beserta titik koordinat GPS (*latitude/longitude*) dan ID blok kebun.
- **Publik / Auditor / PKS:** Memindai **QR Code** atau memasukkan kode *batch*/bibit untuk melihat riwayat lengkap Digital Passport secara transparan.

---

## 🚀 Panduan Menjalankan Secara Lokal / Server

### 1. Jaringan Blockchain & Chaincode
```bash
cd fabric-samples/test-network
./network.sh up createChannel -c benihnusachannel -ca -s couchdb
./network.sh deployCC -c benihnusachannel -ccn benihnusa -ccp ../../chaincode -ccl typescript
```

### 2. Backend Server
```bash
cd backend
npm install
npm run dev
```

### 3. Frontend Web
```bash
cd frontend
npm install --legacy-peer-deps
npm run dev
```
