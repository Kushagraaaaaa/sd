import React, { useState, useEffect } from 'react';
import { Table, Alert, Spinner, Button, Badge } from 'react-bootstrap';
import { bookAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import '../styles/Components.css';

const BookList = ({ refreshTrigger }) => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { isAdmin } = useAuth();
  const [deleteLoading, setDeleteLoading] = useState(null);

  useEffect(() => {
    fetchBooks();
  }, [refreshTrigger]);

  const fetchBooks = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await bookAPI.getAllBooks();
      setBooks(response.data.data);
    } catch (err) {
      setError('Failed to fetch books. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      setDeleteLoading(id);
      try {
        await bookAPI.deleteBook(id);
        setBooks(books.filter(book => book.id !== id));
      } catch (err) {
        setError('Failed to delete book.');
      } finally {
        setDeleteLoading(null);
      }
    }
  };

  if (loading) {
    return <Spinner animation="border" />;
  }

  return (
    <div className="book-list-container">
      {error && <Alert variant="danger">{error}</Alert>}
      
      {books.length === 0 ? (
        <Alert variant="info">No books available yet.</Alert>
      ) : (
        <div className="table-responsive">
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>ISBN</th>
                <th>Category</th>
                <th>Available</th>
                <th>Total</th>
                {isAdmin() && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr key={book.id}>
                  <td className="book-title">{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.isbn}</td>
                  <td>{book.category || 'N/A'}</td>
                  <td>
                    <Badge bg={book.availableCopies > 0 ? 'success' : 'danger'}>
                      {book.availableCopies}
                    </Badge>
                  </td>
                  <td>{book.totalCopies}</td>
                  {isAdmin() && (
                    <td>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDelete(book.id)}
                        disabled={deleteLoading === book.id}
                      >
                        {deleteLoading === book.id ? 'Deleting...' : 'Delete'}
                      </Button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}
    </div>
  );
};

export default BookList;
