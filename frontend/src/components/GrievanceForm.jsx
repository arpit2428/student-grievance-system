import React, { useState } from 'react';
import { grievanceAPI } from '../api.js';
import './GrievanceForm.css';

const GrievanceForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Academic'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!formData.title || !formData.description) {
        setError('Please fill in all fields');
        setLoading(false);
        return;
      }

      const response = await grievanceAPI.createGrievance(
        formData.title,
        formData.description,
        formData.category
      );

      setLoading(false);
      onSubmit(response.data.grievance);
      setFormData({ title: '', description: '', category: 'Academic' });
    } catch (error) {
      setLoading(false);
      setError(error.response?.data?.message || 'Failed to submit grievance');
    }
  };

  return (
    <div className="grievance-form-container">
      <h3>Submit New Grievance</h3>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit} className="grievance-form">
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter grievance title"
          />
        </div>
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe your grievance in detail"
            rows="4"
          />
        </div>
        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="Academic">Academic</option>
            <option value="Hostel">Hostel</option>
            <option value="Transport">Transport</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-success" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Grievance'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default GrievanceForm;
