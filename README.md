#  Ripple – Social Media Platform

A full-stack MERN social media application where users can connect with friends, share posts, and interact with content.

## 📸 Preview

<p align="center">
  <img width="90%" src="https://github.com/user-attachments/assets/f48ac283-94f4-4ea0-b546-647f5aaa665f" alt="Ripple preview" />
</p>

<p align="center">
  <img width="48%" src="https://github.com/user-attachments/assets/f805358a-bae5-464f-bf63-d4c6a244a0ae" alt="Ripple interface" />
</p>

## ✨ Features

- **Authentication:** Secure registration and login with JWT and bcrypt.
- **User Profiles:** Manage profiles, profile pictures, and friends.
- **Posts:** Create, share, and delete posts.
- **Media Sharing:** Upload images, videos, audio, and documents.
- **Engagement:** Like, unlike, and comment on posts.
- **User Discovery:** Explore and search for users and posts.
- **Interface:** Light and dark themes with responsive navigation.

## 🛠️ Tech Stack

| Frontend | Backend | Database |
|---|---|---|
| React.js | Node.js | MongoDB Atlas |
| Redux | Express.js | Mongoose |
| Material UI | JWT, bcrypt | |
| Formik, Yup | Multer | |

## 🚀 Getting Started

### Prerequisites
- Node.js and npm
- Git
- MongoDB Atlas account

### 1. Clone the repository

```bash
git clone https://github.com/Priya8333/Ripple.git
cd Ripple
```

### 2. Backend setup

```bash
cd Backend
npm install
```

Create a `.env` file inside the `Backend` folder:

```env
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_random_secret_key
PORT=6001
```

Start the backend:

```bash
npm start
```

### 3. Frontend setup

Open another terminal:

```bash
cd Frontend
npm install
npm start
```

Open the frontend at `http://localhost:3000`.

## 🎥 Demo

[Watch Ripple in action](https://github.com/user-attachments/assets/4625dc27-2d90-4beb-95d5-8838b0f0104c)

---

⭐ If you like Ripple, consider giving the repository a star!
