import React, { useState } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';
import { bookAPI } from '../services/api';
import '../styles/Components.css';

const AddBook = ({ onBookAdded }) => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    description: '',
    totalCopies: 1,
    availableCopies: 1,
    category: '',
    publisher: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'totalCopies' || name === 'availableCopies' ? parseInt(value) : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await bookAPI.createBook(formData);
      setMessageType('success');
      setMessage('Book added successfully!');
      setFormData({
        title: '',
        author: '',
        isbn: '',
        description: '',
        totalCopies: 1,
        availableCopies: 1,
        category: '',
        publisher: '',
      });
      onBookAdded();
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessageType('danger');
      setMessage(err.response?.data?.message || 'Failed to add book.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-book-container">
      {message && <Alert variant={messageType}>{message}</Alert>}
      
      <Form onSubmit={handleSubmit} className="add-book-form">
        <Form.Group className="mb-3">
          <Form.Label>Book Title</Form.Label>
          <Form.Control
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter book title"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Author</Form.Label>
          <Form.Control
            type="text"
            name="author"
            value={formData.author}
            onChange={handleChange}
            placeholder="Enter author name"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>ISBN</Form.Label>
          <Form.Control
            type="text"
            name="isbn"
            value={formData.isbn}
            onChange={handleChange}
            placeholder="Enter ISBN"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Category</Form.Label>
          <Form.Control
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="Enter book category"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Publisher</Form.Label>
          <Form.Control
            type="text"
            name="publisher"
            value={formData.publisher}
            onChange={handleChange}
            placeholder="Enter publisher name"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter book description"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Total Copies</Form.Label>
          <Form.Control
            type="number"
            name="totalCopies"
            value={formData.totalCopies}
            onChange={handleChange}
            min="1"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Available Copies</Form.Label>
          <Form.Control
            type="number"
            name="availableCopies"
            value={formData.availableCopies}
            onChange={handleChange}
            min="0"
            max={formData.totalCopies}
            required
          />
        </Form.Group>

        <Button 
          variant="primary" 
          type="submit"
          disabled={loading}
        >
          {loading ? 'Adding...' : 'Add Book'}
        </Button>
      </Form>
    </div>
  );
};

export default AddBook;
