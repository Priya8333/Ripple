
# 🌊 Ripple – Social Media Platform

Ripple is a full-stack MERN social media application designed to help people connect, communicate, and share their moments. Users can create profiles, connect with friends, share multimedia posts, like and comment on posts, and explore other users.

---

## 📸 Project Preview

<!-- Add your screenshots below -->

<p align="center">
<img width="951" height="375" alt="Screenshot 2026-12-26 212244" src="https://github.com/user-attachments/assets/f48ac283-94f4-4ea0-b546-647f5aaa665f" />
<img width="445" height="422" alt="Screenshot 2026-12-26 212117" src="https://github.com/user-attachments/assets/f805358a-bae5-464f-bf63-d4c6a244a0ae" />
</p>

---

## ✨ Features

### 🔐 Authentication
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Protected routes and user authorization.

### 👤 User Profiles
- Create and manage user profiles.
- Upload profile pictures.
- Add and remove friends.
- Prevent users from adding themselves as friends.

### 📝 Posts & Multimedia Sharing
- Create and share posts.
- Upload and share images:
  - JPG
  - JPEG
  - PNG
  - GIF
  - WEBP
- Upload and share videos:
  - MP4
  - MOV
  - WEBM
- Upload audio files:
  - MP3
  - WAV
  - OGG
  - M4A
- Upload documents:
  - PDF
  - DOC
  - DOCX
  - TXT

### ❤️ Engagement
- Like and unlike posts.
- Comment on posts.
- View posts shared by other users.

### 🗑️ Post Management
- Delete your own posts.
- Restrict post deletion to the post owner.

### 🔍 Search & Navigation
- Search for users and posts.
- Navigate through the application.
- Access messages, notifications, and help interfaces.
- Toggle between light and dark themes.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js |
| State Management | Redux |
| UI Framework | Material UI |
| Routing | React Router |
| Forms | Formik, Yup |
| File Uploads | React Dropzone |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT, bcrypt |
| File Handling | Multer |


---

## 🚀 Getting Started

Follow these instructions to run Ripple locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git
- MongoDB Atlas account

**Note:** You don't need to install MongoDB locally if you're using MongoDB Atlas.

### 1. Clone the Repository

```bash
git clone https://github.com/Priya8333/Ripple.git

cd Ripple
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd Backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the Backend folder:

```env
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_random_secret_key
PORT=6001
```

Replace the placeholder values with your actual credentials.

**Important:**
- Never upload your `.env` file to GitHub.
- Keep your MongoDB credentials private.
- Generate a strong random JWT secret.

Start the backend:

```bash
npm start
```

Backend runs at:

```text
http://localhost:6001
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd Frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm start
```

Frontend runs at:
---

## 📷 Project Working

<p align="center">
 <img width="951" height="375" alt="Screenshot 2026-12-26 212244" src="https://github.com/user-attachments/assets/f48ac283-94f4-4ea0-b546-647f5aaa665f" />
<img width="445" height="422" alt="Screenshot 2026-12-26 212117" src="https://github.com/user-attachments/assets/f805358a-bae5-464f-bf63-d4c6a244a0ae" />
</p>

---

[https://github.com/user-attachments/assets/YOUR-VIDEO-ID](https://github.com/user-attachments/assets/4625dc27-2d90-4beb-95d5-8838b0f0104c



)

---
## 🔒 Security

- Passwords are hashed using bcrypt.
- JWT tokens are used for authentication.
- Protected routes require valid authentication.
- Environment variables store sensitive credentials.
- Users can delete only their own posts.

---


## 👨‍💻 Author

**Priya**

GitHub: [@Priya8333](https://github.com/Priya8333)


If you like this project, consider giving the repository a star ⭐ on GitHub.

Thank you for checking out Ripple!
