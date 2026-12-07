# 🌍 Places – Share Your Favourite Places

A full-stack MERN application where users can create an account, share places they love, and explore places shared by other people. Each place includes a title, description, address, and image, making it easy to discover and revisit interesting locations.

**Project Live on**-https://places-finder-app-15.web.app/

## ✨ Features

- **User Authentication** – Sign up and log in using email and password.
- **Secure Password Storage** – Passwords are hashed using bcrypt before being stored.
- **JWT Authentication** – Protected API routes use JSON Web Tokens to verify authenticated users.
- **Share Places** – Create and share places with a title, description, address, and image.
- **Explore Places** – Browse registered users and view the places they have shared.
- **Edit Places** – Update the title and description of places you have created.
- **Delete Places** – Delete your own places along with their associated uploaded images.
- **Image Uploads** – Upload profile and place images using Multer.
- **Form Validation** – Validate user input on both frontend and backend.
- **Responsive UI** – Component-based interface with React and client-side routing.

## 🧰 Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, React Router, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| File Uploads | Multer, UUID |
| Validation | express-validator |
| Maps | Leaflet |

## 📁 Project Structure

```text
Places/
│
├── BACKEND/
│   ├── controllers/
│   │   ├── places-controllers.js
│   │   └── users-controllers.js
│   │
│   ├── middleware/
│   │   ├── check-auth.js
│   │   └── file-upload.js
│   │
│   ├── models/
│   │   ├── http-error.js
│   │   ├── place.js
│   │   └── user.js
│   │
│   ├── routes/
│   │   ├── places-routes.js
│   │   └── users-routes.js
│   │
│   ├── uploads/
│   │   └── images/
│   │
│   ├── app.js
│   └── package.json
│
└── Frontend/
    ├── src/
    │   ├── places/
    │   │   ├── components/
    │   │   └── pages/
    │   │
    │   ├── shared/
    │   │   ├── components/
    │   │   ├── context/
    │   │   ├── hooks/
    │   │   └── util/
    │   │
    │   ├── user/
    │   │   ├── components/
    │   │   └── pages/
    │   │
    │   ├── App.jsx
    │   └── index.jsx
    │
    └── package.json
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Dead-jpg/Places.git

cd Places
```

### 2. Backend Setup

```bash
cd BACKEND

npm install
```

Create a `.env` file inside the `BACKEND` directory.

```env
PORT=3200

DB_USER=your_mongodb_username
DB_PASSWORD=your_mongodb_password
DB_NAME=your_database_name

JWT_KEY=your_secret_key
```

Start the backend server:

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:3200
```

### 3. Frontend Setup

Open another terminal:

```bash
cd Frontend

npm install
```

Create a `.env` file inside the `Frontend` directory.

```env
VITE_BACKEND_URL=http://localhost:3200/api

VITE_ASSET_URL=http://localhost:3200
```

Start the frontend:

```bash
npm run dev
```

Frontend will be available at:

```text
http://localhost:5173
```

## 🔌 API Endpoints

All API routes are prefixed with `/api`.

### User Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | `/users` | Fetch all registered users |
| POST | `/users/signup` | Register a new user |
| POST | `/users/login` | Authenticate an existing user |

### Places Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | `/places/:pid` | Fetch a particular place |
| GET | `/places/user/:uid` | Fetch places belonging to a user |
| POST | `/places` | Create a new place |
| PATCH | `/places/:pid` | Update an existing place |
| DELETE | `/places/:pid` | Delete a place |

**Authentication:** The create, update, and delete endpoints require a valid JWT.

Include the token in the request headers:

```http
Authorization: Bearer <your_jwt_token>
```

## 🔄 Application Workflow

### 1. User Registration

- Users register by providing their name, email, password, and profile image.
- Express validates the incoming information.
- bcrypt hashes the password before saving it.
- MongoDB stores the registered user details.
- The backend generates a JWT for authentication.

### 2. User Login

- The user provides their email and password.
- The backend retrieves the corresponding user from MongoDB.
- bcrypt compares the entered password with the stored hash.
- After successful authentication, a JWT is returned to the frontend.

### 3. Creating a Place

- Authenticated users fill in the place details.
- React sends the information using FormData.
- Multer handles the uploaded image.
- Express validates the input.
- Mongoose stores the place in MongoDB.
- The created place is associated with the user's document.

### 4. Updating and Deleting Places

- Users can update the title and description of their own places.
- JWT middleware identifies the authenticated user.
- The backend verifies ownership before allowing modifications.
- When a place is deleted, its database reference and associated image are removed.

## 🔐 Security & Validation

- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected Express routes using custom middleware.
- Ownership verification before updating or deleting places.
- Input validation using express-validator.
- Environment variables for database credentials and authentication secrets.

## 🚀 Available Scripts

**Backend**

```bash
npm run dev
npm start
```

**Frontend**

```bash
npm run dev
npm run build
npm run preview
```

## 🔮 Future Improvements

- Search and filter places by location.
- Add pagination for users and places.
- Improve interactive map-based location selection.
- Add user reviews and ratings.
- Implement automated testing.
- Improve deployment and production configuration.

## 👨‍💻 Author

**Jashith Poojary**

GitHub: [@Dead-jpg](https://github.com/Dead-jpg)

---

⭐ If you like this project, consider giving it a star!
