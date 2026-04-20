import React, { useState, useEffect } from 'react';
import { Table, Alert, Spinner, Button, Badge } from 'react-bootstrap';
import { issueAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import '../styles/Components.css';

const IssueHistory = ({ refreshTrigger }) => {
  const { user } = useAuth();
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [returnLoading, setReturnLoading] = useState(null);

  useEffect(() => {
    fetchUserIssues();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshTrigger]);

  const fetchUserIssues = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await issueAPI.getUserIssues(user.id);
      setIssues(response.data.data);
    } catch (err) {
      setError('Failed to fetch issue history. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReturnBook = async (issueId) => {
    if (window.confirm('Are you sure you want to return this book?')) {
      setReturnLoading(issueId);
      try {
        await issueAPI.returnBook(issueId);
        setIssues(issues.map(issue => 
          issue.id === issueId ? { ...issue, status: 'RETURNED', returnedAt: new Date().toISOString() } : issue
        ));
      } catch (err) {
        setError('Failed to return book.');
      } finally {
        setReturnLoading(null);
      }
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'ACTIVE':
        return <Badge bg="warning">Active</Badge>;
      case 'RETURNED':
        return <Badge bg="success">Returned</Badge>;
      case 'OVERDUE':
        return <Badge bg="danger">Overdue</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  if (loading) {
    return <Spinner animation="border" />;
  }

  return (
    <div className="issue-history-container">
      {error && <Alert variant="danger">{error}</Alert>}
      
      {issues.length === 0 ? (
        <Alert variant="info">You haven't issued any books yet.</Alert>
      ) : (
        <div className="table-responsive">
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Book Title</th>
                <th>Issued Date</th>
                <th>Due Date</th>
                <th>Returned Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {issues.map((issue) => (
                <tr key={issue.id}>
                  <td>{issue.bookTitle}</td>
                  <td>{new Date(issue.issuedAt).toLocaleDateString()}</td>
                  <td>{new Date(issue.dueDate).toLocaleDateString()}</td>
                  <td>{issue.returnedAt ? new Date(issue.returnedAt).toLocaleDateString() : '-'}</td>
                  <td>{getStatusBadge(issue.status)}</td>
                  <td>
                    {issue.status === 'ACTIVE' && (
                      <Button
                        variant="success"
                        size="sm"
                        onClick={() => handleReturnBook(issue.id)}
                        disabled={returnLoading === issue.id}
                      >
                        {returnLoading === issue.id ? 'Returning...' : 'Return Book'}
                      </Button>
                    )}
                    {issue.status !== 'ACTIVE' && '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}
    </div>
  );
};

export default IssueHistory;
