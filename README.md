# 🛡️ Secure Articles API – Praktikum WSE P8  
REST API dengan fitur Authentication, Refresh Token, RBAC, Security Hardening, dan Observability.

Project ini dikembangkan sebagai bagian dari **Praktikum WSE (Web Service Engineering)**, dengan fokus pada pembuatan REST API yang aman menggunakan:

- ✔ JWT Access Token  
- ✔ JWT Refresh Token  
- ✔ RBAC (Role-Based Access Control: user/admin)  
- ✔ CRUD Articles dengan otorisasi  
- ✔ Rate Limiting  
- ✔ Helmet Security  
- ✔ CORS  
- ✔ Swagger (OpenAPI Docs)  
- ✔ Correlation ID Logging (Pino + Middleware)

---

## 🚀 **Tech Stack**
- Node.js + Express.js  
- MongoDB + Mongoose  
- JWT (jsonwebtoken)  
- Joi Validation  
- Pino Logger  
- Swagger UI (OpenAPI v3)  
- Helmet, CORS, Express Rate Limit  

---

## 📁 **Project Structure**

src/
│── controllers/
│── middlewares/
│── repositories/
│── routes/
│── services/
│── utils/
│── docs/openapi.yaml
│── app.js
│── server.js
.env
package.json

yaml
Copy code

---

## 🔧 **Installation**

### 1. Clone Repository
```sh
git clone <repository-url>
cd P8-SecureArticles-NimAnda
2. Install Dependencies
sh
Copy code
npm install
3. Copy .env.example → .env
Isi variabel berikut:

env
Copy code
NODE_ENV=development
PORT=3000
DB_URI=<mongodb-uri>

LOG_LEVEL=debug

JWT_ACCESS_SECRET=supersceret_access_123
JWT_REFRESH_SECRET=supersceret_refresh_123
JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_EXPIRES=7d
4. Run Server
sh
Copy code
npm run dev
Server berjalan di:
👉 http://localhost:3000

Swagger Docs:
👉 http://localhost:3000/docs

📌 Authentication Endpoints
Method	Endpoint	Auth	Deskripsi
POST	/api/auth/register	❌ Public	Register user baru (user/admin)
POST	/api/auth/login	❌ Public	Login → dapat accessToken + refreshToken
POST	/api/auth/refresh	❌ Public	Perbarui accessToken
POST	/api/auth/logout	✔ Access Token	Logout & invalidasi refreshToken
GET	/api/auth/me	✔ Access Token	Profil user dari JWT

📝 Articles Endpoints (CRUD + RBAC)
Method	Endpoint	Auth	Role	Deskripsi
GET	/api/articles	❌ Public	public	List + filter + pagination + search
POST	/api/articles	✔ Access	user/admin	Buat article (author dari JWT)
PUT	/api/articles/:id	✔ Access	owner/admin	Update article
DELETE	/api/articles/:id	✔ Access	admin	Hapus article

🐾 System Endpoints
Method	Endpoint	Auth	Deskripsi
GET	/health	❌ Public	Cek status server
GET	/docs	❌ Public	Swagger UI

🔥 Postman Usage Guide
1. Register User
bash
Copy code
POST /api/auth/register
Content-Type: application/json

{
  "name": "User1",
  "email": "user1@gmail.com",
  "password": "123456"
}
2. Login
bash
Copy code
POST /api/auth/login

{
  "email": "user1@gmail.com",
  "password": "123456"
}
Example Response:

json
Copy code
{
  "success": true,
  "message": "Logged in",
  "data": {
    "accessToken": "eyJhbGciOi...",
    "refreshToken": "eyJhbGciOi..."
  }
}
✔ Simpan kedua token!

3. Create Article (need Bearer Token)
pgsql
Copy code
POST /api/articles
Authorization: Bearer <ACCESS_TOKEN>
Content-Type: application/json

{
  "title": "Artikel Pertama",
  "content": "Konten artikel",
  "tags": ["api", "secure-api"],
  "status": "published"
}
4. Update Article
bash
Copy code
PUT /api/articles/<ID>
Authorization: Bearer <ACCESS_TOKEN>

{
  "title": "Artikel Revised",
  "content": "Konten revisi"
}
5. Delete Article (Admin Only)
php-template
Copy code
DELETE /api/articles/<ID>
Authorization: Bearer <ADMIN_ACCESS_TOKEN>
6. Refresh Token
bash
Copy code
POST /api/auth/refresh
{
  "refreshToken": "<REFRESH_TOKEN>"
}
7. Logout
bash
Copy code
POST /api/auth/logout
Authorization: Bearer <ACCESS_TOKEN>
🛠 Development Scripts
Command	Fungsi
npm run dev	Jalankan server dengan Nodemon
npm start	Production mode

🧪 Testing Tools
Gunakan:

Postman / Thunder Client

Swagger UI

MongoDB Compass

👤 Author
M. Delfian Tirta Nugraha
Praktikum WSE – UIN Antasari