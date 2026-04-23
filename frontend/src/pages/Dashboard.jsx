import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { grievanceAPI } from '../api.js';
import GrievanceForm from '../components/GrievanceForm.jsx';
import GrievanceList from '../components/GrievanceList.jsx';
import './Dashboard.css';

const Dashboard = () => {
  const [grievances, setGrievances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchGrievances();
  }, []);

  const fetchGrievances = async () => {
    try {
      setLoading(true);
      const response = await grievanceAPI.getGrievances();
      setGrievances(response.data.grievances);
      setError('');
    } catch (error) {
      setError('Failed to load grievances');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      fetchGrievances();
      return;
    }

    try {
      setLoading(true);
      const response = await grievanceAPI.searchGrievances(searchQuery);
      setGrievances(response.data.grievances);
    } catch (error) {
      setError('Search failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGrievanceSubmit = async (newGrievance) => {
    setGrievances([newGrievance, ...grievances]);
    setShowForm(false);
  };

  const handleGrievanceDelete = (grievanceId) => {
    setGrievances(grievances.filter(g => g._id !== grievanceId));
  };

  const handleGrievanceUpdate = (updatedGrievance) => {
    setGrievances(grievances.map(g => 
      g._id === updatedGrievance._id ? updatedGrievance : g
    ));
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Student Grievance Management System</h1>
        <button onClick={handleLogout} className="btn btn-logout">Logout</button>
      </header>

      <div className="dashboard-container">
        {error && <div className="error-message" style={{ color: '#dc3545', marginBottom: '1rem' }}>{error}</div>}

        <div className="search-section">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Search grievances by title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="btn btn-search">Search</button>
            {searchQuery && (
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={() => {
                  setSearchQuery('');
                  fetchGrievances();
                }}
              >
                Clear
              </button>
            )}
          </form>
        </div>

        <div className="form-section">
          {!showForm ? (
            <button 
              onClick={() => setShowForm(true)}
              className="btn btn-success btn-large"
            >
              + Submit New Grievance
            </button>
          ) : (
            <GrievanceForm 
              onSubmit={handleGrievanceSubmit}
              onCancel={() => setShowForm(false)}
            />
          )}
        </div>

        <div className="grievances-section">
          <h2>Your Grievances</h2>
          {loading ? (
            <p>Loading grievances...</p>
          ) : grievances.length === 0 ? (
            <p className="no-grievances">No grievances found. Submit one to get started!</p>
          ) : (
            <GrievanceList 
              grievances={grievances}
              onDelete={handleGrievanceDelete}
              onUpdate={handleGrievanceUpdate}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
