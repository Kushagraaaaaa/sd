import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Nav, Navbar, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import BookList from '../components/BookList';
import AddBook from '../components/AddBook';
import IssueBook from '../components/IssueBook';
import IssueHistory from '../components/IssueHistory';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout, isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState('books');
  const [refreshBooks, setRefreshBooks] = useState(false);
  const [refreshIssues, setRefreshIssues] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleBookAdded = () => {
    setRefreshBooks(!refreshBooks);
  };

  const handleIssueAction = () => {
    setRefreshBooks(!refreshBooks);
    setRefreshIssues(!refreshIssues);
  };

  return (
    <div className="dashboard">
      <Navbar bg="dark" variant="dark" expand="lg" className="navbar-custom">
        <Container>
          <Navbar.Brand href="/">📚 Library Management</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <span className="navbar-text">Welcome, {user?.name}!</span>
              {isAdmin() && <span className="badge bg-warning ms-2">ADMIN</span>}
              <Button 
                variant="outline-light" 
                size="sm" 
                onClick={handleLogout}
                className="ms-3"
              >
                Logout
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container fluid className="dashboard-container">
        <Row className="h-100">
          <Col md={2} className="sidebar">
            <Nav variant="pills" className="flex-column nav-custom">
              <Nav.Item>
                <Nav.Link 
                  active={activeTab === 'books'}
                  onClick={() => setActiveTab('books')}
                >
                  📖 View Books
                </Nav.Link>
              </Nav.Item>
              {isAdmin() && (
                <Nav.Item>
                  <Nav.Link 
                    active={activeTab === 'addBook'}
                    onClick={() => setActiveTab('addBook')}
                  >
                    ➕ Add Book
                  </Nav.Link>
                </Nav.Item>
              )}
              <Nav.Item>
                <Nav.Link 
                  active={activeTab === 'issueBook'}
                  onClick={() => setActiveTab('issueBook')}
                >
                  📤 Issue Book
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link 
                  active={activeTab === 'history'}
                  onClick={() => setActiveTab('history')}
                >
                  📋 Issue History
                </Nav.Link>
              </Nav.Item>
            </Nav>
          </Col>

          <Col md={10} className="content-area">
            <div className="content-wrapper">
              {activeTab === 'books' && (
                <div>
                  <h2>📚 Available Books</h2>
                  <BookList key={refreshBooks} refreshTrigger={refreshBooks} />
                </div>
              )}

              {isAdmin() && activeTab === 'addBook' && (
                <div>
                  <h2>➕ Add New Book</h2>
                  <AddBook onBookAdded={handleBookAdded} />
                </div>
              )}

              {activeTab === 'issueBook' && (
                <div>
                  <h2>📤 Issue a Book</h2>
                  <IssueBook onIssueSuccess={handleIssueAction} />
                </div>
              )}

              {activeTab === 'history' && (
                <div>
                  <h2>📋 Your Issue History</h2>
                  <IssueHistory key={refreshIssues} refreshTrigger={refreshIssues} />
                </div>
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Dashboard;
