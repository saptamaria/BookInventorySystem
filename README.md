# Book Inventory Management System

A full-stack MERN application for managing book inventory with CRUD operations, search/filter functionality, dark mode, and real-time notifications.

## 🚀 Features

### Core Features
- ✅ Add new books with complete details
- ✅ View all books in a table format
- ✅ Edit existing book information
- ✅ Delete books with confirmation
- ✅ Real-time UI updates (no manual refresh needed)

### Bonus Features
- 🔍 **Search** - Search books by title or author
- 🎯 **Filter** - Filter by genre or author
- 📊 **Statistics** - Display total book count, out-of-stock books, and inventory value
- 🌓 **Dark Mode** - Toggle between light and dark themes
- 🔔 **Toast Notifications** - Success/error notifications for all operations
- 💅 **Material-UI Design** - Clean, modern, and responsive layout

## 📁 Project Structure

```
book-inventory/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   └── bookController.js
│   ├── models/
│   │   └── Book.js
│   ├── routes/
│   │   └── bookRoutes.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── AddBookForm.js
│   │   │   ├── BookList.js
│   │   │   ├── BookStats.js
│   │   │   ├── DeleteConfirmation.js
│   │   │   └── EditBookModal.js
│   │   ├── services/
│   │   │   └── bookService.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── .gitignore
│   └── package.json
└── README.md
```

## 🛠️ Technologies Used

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

### Frontend
- **React.js** - UI library
- **Material-UI** - Component library
- **Axios** - HTTP client
- **React Toastify** - Toast notifications

## 📋 Prerequisites

Before running this application, make sure you have:

- **Node.js** (v14 or higher)
- **MongoDB** (running locally or MongoDB Atlas account)
- **npm** or **yarn** package manager

## ⚙️ Installation & Setup

### 1. Clone or Navigate to Project Directory

```bash
cd "c:\Users\Student\Desktop\sapta maria"
```

### 2. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# The .env file is already created with:
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/book_inventory

# Start the backend server
npm start
```

The backend will run on **http://localhost:5000**

### 3. Frontend Setup

Open a new terminal:

```bash
# Navigate to frontend folder
cd "c:\Users\Student\Desktop\sapta maria\frontend"

# Install dependencies
npm install

# Start the React app
npm start
```

The frontend will run on **http://localhost:3000**

## 🗄️ Database Setup

### Option 1: Local MongoDB

1. Make sure MongoDB is installed and running locally
2. The database `book_inventory` will be created automatically
3. Default connection: `mongodb://localhost:27017/book_inventory`

### Option 2: MongoDB Atlas (Cloud)

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string
4. Update `backend/.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/book_inventory
   ```

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books` | Get all books |
| GET | `/api/books/:id` | Get single book |
| POST | `/api/books` | Add new book |
| PUT | `/api/books/:id` | Update book |
| DELETE | `/api/books/:id` | Delete book |

## 📊 Book Schema

```javascript
{
  title: String (required),
  author: String (required),
  genre: String (required),
  price: Number (required),
  stock: Number (default: 0),
  publishedYear: Number,
  createdAt: Date (default: Date.now)
}
```

## 🎨 Features Demo

### Add Book
- Click "Add Book" button
- Fill in the form with book details
- Submit to add the book instantly

### Edit Book
- Click the edit icon on any book row
- Modify the details in the modal
- Save to update immediately

### Delete Book
- Click the delete icon on any book row
- Confirm deletion in the popup
- Book is removed instantly

### Search & Filter
- Use the search bar to find books by title or author
- Filter by genre or author using dropdown menus
- Combine search and filters for precise results

### Dark Mode
- Toggle dark mode using the sun/moon icon in the header
- Theme persists across the entire application

### Statistics
- View total number of books
- See how many books are out of stock
- Check total inventory value

## 🚨 Troubleshooting

### Backend won't start
- Check if MongoDB is running
- Verify `.env` file exists with correct values
- Make sure port 5000 is not in use

### Frontend won't connect to backend
- Ensure backend is running on port 5000
- Check CORS settings in `server.js`
- Verify API URL in `frontend/src/services/bookService.js`

### Database connection error
- Verify MongoDB is running: `mongod --version`
- Check connection string in `.env`
- For MongoDB Atlas, check network access and credentials

## 📝 Development Scripts

### Backend
```bash
npm start          # Start server with node
npm run dev        # Start with nodemon (auto-restart)
```

### Frontend
```bash
npm start          # Start development server
npm run build      # Build for production
npm test           # Run tests
```

## 🎯 Future Enhancements

- User authentication and authorization
- Book cover image uploads
- Export data to CSV/PDF
- Advanced analytics dashboard
- Categories and tags
- Multi-language support
- Barcode scanning

## 👨‍💻 Author

Created as a full-stack MERN application for book inventory management.

## 📄 License

This project is open source and available for educational purposes.

---

**Happy Coding! 📚✨**
