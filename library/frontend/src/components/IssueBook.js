import React, { useState, useEffect } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';
import { Table } from 'react-bootstrap';
import { bookAPI, issueAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import '../styles/Components.css';

const IssueBook = ({ onIssueSuccess }) => {
  const { user } = useAuth();
  const [books, setBooks] = useState([]);
  const [selectedBookId, setSelectedBookId] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [booksLoading, setBooksLoading] = useState(true);

  useEffect(() => {
    fetchAvailableBooks();
  }, []);

  const fetchAvailableBooks = async () => {
    setBooksLoading(true);
    try {
      const response = await bookAPI.getAllBooks();
      const availableBooks = response.data.data.filter(book => book.availableCopies > 0);
      setBooks(availableBooks);
    } catch (err) {
      setMessage('Failed to fetch books.');
      setMessageType('danger');
    } finally {
      setBooksLoading(false);
    }
  };

  const handleIssueBook = async (e) => {
    e.preventDefault();
    if (!selectedBookId) {
      setMessage('Please select a book.');
      setMessageType('warning');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const response = await issueAPI.issueBook(user.id, parseInt(selectedBookId));
      setMessageType('success');
      setMessage(`Book issued successfully! Due date: ${new Date(response.data.data.dueDate).toLocaleDateString()}`);
      setSelectedBookId('');
      fetchAvailableBooks();
      onIssueSuccess();
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessageType('danger');
      setMessage(err.response?.data?.message || 'Failed to issue book.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="issue-book-container">
      {message && <Alert variant={messageType}>{message}</Alert>}
      
      <Form onSubmit={handleIssueBook} className="issue-book-form">
        <Form.Group className="mb-3">
          <Form.Label>Select a Book to Issue</Form.Label>
          <Form.Select
            value={selectedBookId}
            onChange={(e) => setSelectedBookId(e.target.value)}
            required
          >
            <option value="">-- Choose a Book --</option>
            {books.map(book => (
              <option key={book.id} value={book.id}>
                {book.title} by {book.author} ({book.availableCopies} available)
              </option>
            ))}
          </Form.Select>
        </Form.Group>

        <Button 
          variant="primary" 
          type="submit"
          disabled={loading || booksLoading}
          className="mb-4"
        >
          {loading ? 'Issuing...' : 'Issue Book'}
        </Button>
      </Form>

      <div className="mt-4">
        <h5>Available Books for Issuance</h5>
        {booksLoading ? (
          <p>Loading books...</p>
        ) : books.length === 0 ? (
          <Alert variant="info">No books available for issuance.</Alert>
        ) : (
          <div className="table-responsive">
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Author</th>
                  <th>Available Copies</th>
                </tr>
              </thead>
              <tbody>
                {books.map(book => (
                  <tr key={book.id}>
                    <td>{book.title}</td>
                    <td>{book.author}</td>
                    <td>{book.availableCopies}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        )}
      </div>
    </div>
  );
};

export default IssueBook;
