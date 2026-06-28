# 🗂️ Task Tracker — MERN Stack Application

A **production-ready, full-stack Task Management application** built with the MERN stack (MongoDB, Express.js, React.js, Node.js). Features a stunning dark dashboard UI with glassmorphism cards, real-time CRUD operations, search, filter, sort, and toast notifications.

---

## ✨ Features

| Feature | Description |
|---|---|
| ✅ **Create Tasks** | Add tasks with title, description, and status |
| 📋 **View Tasks** | Glassmorphism cards with status indicators |
| ✏️ **Edit Tasks** | Modal form to update any task field |
| 🗑️ **Delete Tasks** | Confirm dialog before deletion |
| 🔍 **Search** | Real-time search by title (Ctrl+K shortcut) |
| 🔖 **Filter** | Filter by All / Pending / In Progress / Completed |
| ↕️ **Sort** | Sort by Newest / Oldest / Alphabetically |
| 📊 **Dashboard Stats** | Live counters for each status category |
| ⏳ **Loading States** | Smooth spinner while fetching data |
| 📭 **Empty State** | Friendly message when no tasks exist |
| 🔔 **Notifications** | Toast messages for all CRUD operations |
| 📱 **Responsive** | Works on desktop, tablet, and mobile |

---

## 🛠️ Tech Stack

### Frontend
- **React 18** with Vite
- **React Router DOM v6**
- **Axios** for HTTP requests
- **React Hot Toast** for notifications
- **React Icons** (Feather icon set)
- **Vanilla CSS** with CSS custom properties

### Backend
- **Node.js** + **Express.js**
- **Mongoose** ODM
- **CORS** + **dotenv**
- **Nodemon** for development

### Database
- **MongoDB Atlas** (cloud-hosted)

---

## 📁 Project Structure

```
task-tracker/
├── client/                    # React frontend
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar/
│   │   │   ├── TaskCard/
│   │   │   ├── TaskForm/
│   │   │   ├── TaskList/
│   │   │   ├── SearchBar/
│   │   │   ├── FilterBar/
│   │   │   ├── Loader/
│   │   │   ├── EmptyState/
│   │   │   └── ConfirmDialog/
│   │   ├── hooks/
│   │   │   └── useTasks.js
│   │   ├── pages/
│   │   │   └── Home/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── server/                    # Express backend
    ├── config/
    │   └── db.js
    ├── controllers/
    │   └── taskController.js
    ├── middleware/
    │   └── errorHandler.js
    ├── models/
    │   └── Task.js
    ├── routes/
    │   └── taskRoutes.js
    ├── server.js
    ├── .env
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) (v9 or higher)
- A [MongoDB Atlas](https://www.mongodb.com/atlas) account (free tier works)

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/task-tracker.git
cd task-tracker
```

---

### 2. Setup the Backend (Server)

```bash
cd server
npm install
```

Create the `.env` file in the `server/` directory:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/task-tracker?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

> **Getting your MongoDB URI:**
> 1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
> 2. Create a free cluster
> 3. Click **Connect → Connect your application**
> 4. Copy the connection string and replace `<username>` and `<password>`
> 5. Add `0.0.0.0/0` to the IP Access List (or your specific IP)

Start the backend server:

```bash
npm run dev      # Development (with nodemon)
# or
npm start        # Production
```

The API will be available at: `http://localhost:5000`

---

### 3. Setup the Frontend (Client)

```bash
cd ../client
npm install
```

The `.env` file in `client/` is already configured:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the React development server:

```bash
npm run dev
```

The app will open at: `http://localhost:3000`

---

## 🌐 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/tasks` | Fetch all tasks |
| `POST` | `/api/tasks` | Create a new task |
| `PUT` | `/api/tasks/:id` | Update a task |
| `DELETE` | `/api/tasks/:id` | Delete a task |

### Example Request — Create Task

```bash
POST http://localhost:5000/api/tasks
Content-Type: application/json

{
  "title": "Build MERN App",
  "description": "Create a full-stack task tracker application",
  "status": "In Progress"
}
```

### Example Response

```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "_id": "6680d1a2b5c4e3f1a2b3c4d5",
    "title": "Build MERN App",
    "description": "Create a full-stack task tracker application",
    "status": "In Progress",
    "createdAt": "2024-06-28T12:00:00.000Z",
    "updatedAt": "2024-06-28T12:00:00.000Z"
  }
}
```

---

## 🗄️ MongoDB Schema

```javascript
{
  title: String,        // Required, max 100 chars
  description: String,  // Required, max 500 chars
  status: String,       // 'Pending' | 'In Progress' | 'Completed'
  createdAt: Date,      // Auto-generated (timestamps: true)
  updatedAt: Date,      // Auto-generated (timestamps: true)
}
```

---

## 🌍 Deployment

### Frontend → Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repository
3. Set the **Root Directory** to `client`
4. Add environment variable:
   ```
   VITE_API_BASE_URL=https://your-backend.onrender.com/api
   ```
5. Deploy!

### Backend → Render

1. Go to [render.com](https://render.com) and create a **Web Service**
2. Connect your GitHub repository
3. Set configuration:
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Add environment variables:
   ```
   MONGODB_URI=your_mongodb_atlas_uri
   PORT=10000
   NODE_ENV=production
   CLIENT_URL=https://your-app.vercel.app
   ```
5. Deploy!

---

## 🔧 Environment Variables

### Server (`server/.env`)

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB Atlas connection string | `mongodb+srv://...` |
| `PORT` | Server port number | `5000` |
| `NODE_ENV` | Environment name | `development` |
| `CLIENT_URL` | Frontend URL (for CORS) | `https://yourapp.vercel.app` |

### Client (`client/.env`)

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Backend API base URL | `http://localhost:5000/api` |

---

## 📸 Screenshots

> *Coming soon — run the app locally to see the UI!*

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Built with ❤️ using the MERN Stack
</p>
