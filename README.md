# PWL25 Mini Project - Students API (Express + MySQL)

## Deskripsi
REST API CRUD sederhana untuk resource `students`. Implementasi menggunakan Express.js dengan struktur MVC dan MySQL.

## Cara jalankan
1. Clone repo
2. Copy `.env.example` ke `.env` dan isi konfigurasi database
3. Buat database & tabel (lihat `sql/create.sql`) atau jalankan perintah SQL di MySQL
4. Install dependency:

npm install
5. Jalankan server:
npm run dev
6. Akses endpoint:
- GET /students
- GET /students/:id
- POST /students
- PUT /students/:id
- DELETE /students/:id

## Middleware
- logger: mencatat method + url
- validate: memvalidasi input body agar tidak kosong
- errorHandler: menampilkan pesan error (termasuk duplicate entry)

## Screenshot
Folder `screenshot/` berisi:
- post_create.png — hasil request POST
- get_all.png — hasil GET all
- get_by_id.png — hasil GET by id
- put_update.png — hasil PUT update

## Live coding (bagian video)
- Implementasi function POST : tunjukkan model -> controller -> route -> Postman
- Tampilkan folder structure, jalankan server, lakukan request Postman.

## Author
Ardihhh (Nama asli: Ardi / M. Rizki Juniardi)
