# ProductHub — Product Management Dashboard

A full-stack MERN application for managing products, built with **Next.js**, **Express.js**, **MongoDB**, and **Tailwind CSS (custom)**. Features full CRUD operations, search, category filtering, and pagination.

---

## ✨ Features

- 📋 **Product Listing** — View all products in a responsive card grid
- ➕ **Create Product** — Add new products with form validation
- ✏️ **Edit Product** — Update products with prefilled form
- 🗑️ **Delete Product** — Remove products with confirmation
- 🔍 **Search** — Filter products by title (debounced)
- 🏷️ **Category Filter** — Filter by product category
- 📄 **Pagination** — Navigate through pages of products
- 🌙 **Dark Theme** — Premium glassmorphism dark UI
- 🔔 **Toast Notifications** — Success/error feedback

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16 (App Router), TypeScript |
| Styling | Custom CSS (dark theme, responsive) |
| Forms | react-hook-form |
| HTTP Client | Axios |
| Notifications | react-hot-toast |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose ODM) |
| Runtime | Node.js 18+ |

---

## 🚀 Setup Instructions

### Prerequisites
- **Node.js** v18 or higher
- **MongoDB** — either [locally installed](https://www.mongodb.com/try/download/community) or a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster

---

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd my-mern-app
```

---

### 2. Backend Setup

```bash
cd server
npm install
```

Create or edit `server/.env`:

```env
MONGO_URI=mongodb://localhost:27017/product-dashboard
PORT=5000
```

> **MongoDB Atlas?** Replace `MONGO_URI` with your Atlas connection string:
> `mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/product-dashboard`

Start the backend:

```bash
# Development (auto-restart on changes)
npm run dev

# Production
npm start
```

You should see:
```
✅ MongoDB connected successfully
🚀 Server running on http://localhost:5000
```

---

### 3. Frontend Setup

In the project root:

```bash
npm install
```

Create or edit `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/products` | Get all products (supports `?search=`, `?category=`, `?page=`, `?limit=`) |
| `GET` | `/api/products/:id` | Get a single product by ID |
| `POST` | `/api/products` | Create a new product |
| `PUT` | `/api/products/:id` | Update an existing product |
| `DELETE` | `/api/products/:id` | Delete a product |

**Health check:** `GET /health`

### Example Request (Create Product)

```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{"title":"Wireless Headphones","price":99.99,"category":"Electronics","description":"Great sound quality"}'
```

---

## 🗃️ Product Schema

```js
{
  title:       String  // required
  description: String  // optional
  price:       Number  // required, >= 0
  category:    String  // optional, default: 'General'
  image:       String  // optional, URL to image
  createdAt:   Date    // auto
  updatedAt:   Date    // auto
}
```

---

## 📁 Project Structure

```
my-mern-app/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout (Navbar + Context + Toast)
│   ├── page.tsx                  # Product listing homepage
│   ├── globals.css               # Global dark theme styles
│   ├── context/
│   │   └── ProductContext.tsx    # React Context (state + API calls)
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── ProductCard.tsx
│   │   ├── ProductForm.tsx       # Shared create/edit form
│   │   ├── SearchFilter.tsx
│   │   └── LoadingSpinner.tsx
│   └── products/
│       ├── create/page.tsx       # Create product page
│       └── [id]/edit/page.tsx    # Edit product page
├── server/                       # Express backend
│   ├── index.js                  # Server entry point
│   ├── models/
│   │   └── Product.js            # Mongoose schema
│   ├── routes/
│   │   └── productRoutes.js      # REST API routes
│   └── package.json
├── .env.local                    # Frontend env variables
└── README.md
```

---

## 🧪 Running Both Simultaneously

Open two terminals:

**Terminal 1 (Backend):**
```bash
cd server && npm run dev
```

**Terminal 2 (Frontend):**
```bash
npm run dev
```

---

## 🌐 Deployment

### Frontend (Vercel)
1. Push to GitHub
2. Import repo on [vercel.com](https://vercel.com)
3. Set env variable: `NEXT_PUBLIC_API_URL=<your-backend-url>/api`

### Backend (Render / Railway)
1. Create a new Web Service on [render.com](https://render.com) or [railway.app](https://railway.app)
2. Set **Root Directory** to `server`
3. **Build command:** `npm install`
4. **Start command:** `npm start`
5. Set env variables: `MONGO_URI` and `PORT`
