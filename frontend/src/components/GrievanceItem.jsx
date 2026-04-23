import React, { useState } from 'react';
import { grievanceAPI } from '../api.js';
import './GrievanceItem.css';

const GrievanceItem = ({ grievance, isExpanded, onToggleExpand, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: grievance.title,
    description: grievance.description,
    category: grievance.category,
    status: grievance.status
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveEdit = async () => {
    setError('');
    setLoading(true);
    try {
      const response = await grievanceAPI.updateGrievance(grievance._id, editData);
      onUpdate(response.data.grievance);
      setIsEditing(false);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to update grievance');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this grievance?')) {
      try {
        setLoading(true);
        await grievanceAPI.deleteGrievance(grievance._id);
        onDelete(grievance._id);
      } catch (error) {
        setError(error.response?.data?.message || 'Failed to delete grievance');
      } finally {
        setLoading(false);
      }
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Academic': '#007bff',
      'Hostel': '#28a745',
      'Transport': '#ffc107',
      'Other': '#6c757d'
    };
    return colors[category] || '#999';
  };

  const getStatusColor = (status) => {
    return status === 'Resolved' ? '#28a745' : '#ffc107';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="grievance-item">
      <div className="grievance-header">
        <div className="grievance-title-section">
          <h4>{grievance.title}</h4>
          <div className="grievance-badges">
            <span 
              className="badge" 
              style={{ backgroundColor: getCategoryColor(grievance.category) }}
            >
              {grievance.category}
            </span>
            <span 
              className="badge" 
              style={{ backgroundColor: getStatusColor(grievance.status) }}
            >
              {grievance.status}
            </span>
          </div>
        </div>
        <button 
          className="expand-btn"
          onClick={onToggleExpand}
        >
          {isExpanded ? '−' : '+'}
        </button>
      </div>

      {isExpanded && (
        <div className="grievance-content">
          {!isEditing ? (
            <>
              <p className="grievance-description">{grievance.description}</p>
              <p className="grievance-date">Submitted: {formatDate(grievance.createdAt)}</p>
              <div className="grievance-actions">
                <button 
                  className="btn btn-sm btn-secondary"
                  onClick={() => setIsEditing(true)}
                  disabled={loading}
                >
                  Edit
                </button>
                <button 
                  className="btn btn-sm btn-danger"
                  onClick={handleDelete}
                  disabled={loading}
                >
                  {loading ? 'Deleting...' : 'Delete'}
                </button>
              </div>
            </>
          ) : (
            <div className="edit-form">
              {error && <div className="error-message">{error}</div>}
              <div className="form-group">
                <label htmlFor={`title-${grievance._id}`}>Title</label>
                <input
                  type="text"
                  id={`title-${grievance._id}`}
                  name="title"
                  value={editData.title}
                  onChange={handleEditChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor={`description-${grievance._id}`}>Description</label>
                <textarea
                  id={`description-${grievance._id}`}
                  name="description"
                  value={editData.description}
                  onChange={handleEditChange}
                  rows="3"
                />
              </div>
              <div className="form-group">
                <label htmlFor={`category-${grievance._id}`}>Category</label>
                <select
                  id={`category-${grievance._id}`}
                  name="category"
                  value={editData.category}
                  onChange={handleEditChange}
                >
                  <option value="Academic">Academic</option>
                  <option value="Hostel">Hostel</option>
                  <option value="Transport">Transport</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor={`status-${grievance._id}`}>Status</label>
                <select
                  id={`status-${grievance._id}`}
                  name="status"
                  value={editData.status}
                  onChange={handleEditChange}
                >
                  <option value="Pending">Pending</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>
              <div className="edit-actions">
                <button 
                  className="btn btn-sm btn-success"
                  onClick={handleSaveEdit}
                  disabled={loading}
                >
                  {loading ? 'Saving...' : 'Save'}
                </button>
                <button 
                  className="btn btn-sm btn-secondary"
                  onClick={() => {
                    setIsEditing(false);
                    setError('');
                  }}
                  disabled={loading}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default GrievanceItem;
