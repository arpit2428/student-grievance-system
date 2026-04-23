import React, { useState } from 'react';
import GrievanceItem from './GrievanceItem.jsx';
import './GrievanceList.css';

const GrievanceList = ({ grievances, onDelete, onUpdate }) => {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="grievance-list">
      {grievances.length === 0 ? (
        <p className="no-data">No grievances found</p>
      ) : (
        <div className="grievances-grid">
          {grievances.map(grievance => (
            <GrievanceItem
              key={grievance._id}
              grievance={grievance}
              isExpanded={expandedId === grievance._id}
              onToggleExpand={() => toggleExpand(grievance._id)}
              onDelete={onDelete}
              onUpdate={onUpdate}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default GrievanceList;
