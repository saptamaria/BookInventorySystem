import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Button,
  AppBar,
  Toolbar,
  IconButton,
  TextField,
  InputAdornment,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Stack
} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import AddIcon from '@mui/icons-material/Add';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import SearchIcon from '@mui/icons-material/Search';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import BookList from './components/BookList';
import AddBookForm from './components/AddBookForm';
import EditBookModal from './components/EditBookModal';
import DeleteConfirmation from './components/DeleteConfirmation';
import BookStats from './components/BookStats';
import * as bookService from './services/bookService';

function App() {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGenre, setFilterGenre] = useState('all');
  const [filterAuthor, setFilterAuthor] = useState('all');

  // Create theme based on dark mode
  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: {
        main: '#1976d2',
      },
      secondary: {
        main: '#dc004e',
      },
    },
  });

  // Fetch all books on component mount
  useEffect(() => {
    fetchBooks();
  }, []);

  // Filter books whenever search/filter changes
  useEffect(() => {
    filterBooks();
  }, [searchTerm, filterGenre, filterAuthor, books]);

  const fetchBooks = async () => {
    try {
      const response = await bookService.getAllBooks();
      setBooks(response.data);
      setFilteredBooks(response.data);
    } catch (error) {
      toast.error('Failed to fetch books');
      console.error('Error fetching books:', error);
    }
  };

  const filterBooks = () => {
    let filtered = [...books];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (book) =>
          book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          book.author.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Genre filter
    if (filterGenre !== 'all') {
      filtered = filtered.filter((book) => book.genre === filterGenre);
    }

    // Author filter
    if (filterAuthor !== 'all') {
      filtered = filtered.filter((book) => book.author === filterAuthor);
    }

    setFilteredBooks(filtered);
  };

  const handleAddBook = async (bookData) => {
    try {
      await bookService.createBook(bookData);
      toast.success('Book added successfully!');
      setAddDialogOpen(false);
      fetchBooks();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add book');
      console.error('Error adding book:', error);
    }
  };

  const handleEditBook = async (id, bookData) => {
    try {
      await bookService.updateBook(id, bookData);
      toast.success('Book updated successfully!');
      setEditDialogOpen(false);
      setSelectedBook(null);
      fetchBooks();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update book');
      console.error('Error updating book:', error);
    }
  };

  const handleDeleteBook = async () => {
    try {
      await bookService.deleteBook(selectedBook._id);
      toast.success('Book deleted successfully!');
      setDeleteDialogOpen(false);
      setSelectedBook(null);
      fetchBooks();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete book');
      console.error('Error deleting book:', error);
    }
  };

  const openEditDialog = (book) => {
    setSelectedBook(book);
    setEditDialogOpen(true);
  };

  const openDeleteDialog = (book) => {
    setSelectedBook(book);
    setDeleteDialogOpen(true);
  };

  // Get unique genres and authors for filters
  const genres = ['all', ...new Set(books.map((book) => book.genre))];
  const authors = ['all', ...new Set(books.map((book) => book.author))];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">
          <Toolbar>
            <MenuBookIcon sx={{ mr: 2, fontSize: 32 }} />
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Book Inventory Management System
            </Typography>
            <IconButton color="inherit" onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
            </IconButton>
          </Toolbar>
        </AppBar>

        <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
          {/* Stats Section */}
          <BookStats books={books} />

          {/* Search and Filter Section */}
          <Box sx={{ mb: 3 }}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center">
              <TextField
                fullWidth
                placeholder="Search by title or author..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
              />
              <FormControl sx={{ minWidth: 200 }}>
                <InputLabel>Filter by Genre</InputLabel>
                <Select
                  value={filterGenre}
                  label="Filter by Genre"
                  onChange={(e) => setFilterGenre(e.target.value)}
                >
                  {genres.map((genre) => (
                    <MenuItem key={genre} value={genre}>
                      {genre === 'all' ? 'All Genres' : genre}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl sx={{ minWidth: 200 }}>
                <InputLabel>Filter by Author</InputLabel>
                <Select
                  value={filterAuthor}
                  label="Filter by Author"
                  onChange={(e) => setFilterAuthor(e.target.value)}
                >
                  {authors.map((author) => (
                    <MenuItem key={author} value={author}>
                      {author === 'all' ? 'All Authors' : author}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => setAddDialogOpen(true)}
                sx={{ minWidth: 150, height: 56 }}
              >
                Add Book
              </Button>
            </Stack>
          </Box>

          {/* Book List */}
          <BookList
            books={filteredBooks}
            onEdit={openEditDialog}
            onDelete={openDeleteDialog}
            darkMode={darkMode}
          />

          {/* Dialogs */}
          <AddBookForm
            open={addDialogOpen}
            onClose={() => setAddDialogOpen(false)}
            onSubmit={handleAddBook}
          />

          <EditBookModal
            open={editDialogOpen}
            onClose={() => {
              setEditDialogOpen(false);
              setSelectedBook(null);
            }}
            onSubmit={handleEditBook}
            book={selectedBook}
          />

          <DeleteConfirmation
            open={deleteDialogOpen}
            onClose={() => {
              setDeleteDialogOpen(false);
              setSelectedBook(null);
            }}
            onConfirm={handleDeleteBook}
            bookTitle={selectedBook?.title}
          />
        </Container>

        {/* Toast Notifications */}
        <ToastContainer
          position="bottom-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme={darkMode ? 'dark' : 'light'}
        />
      </Box>
    </ThemeProvider>
  );
}

export default App;
