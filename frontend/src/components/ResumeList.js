import React from 'react';
import axios from 'axios';
import PDFExport from './PDFExport';

const ResumeList = ({ resumes, onEdit, onUpdate }) => {
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this resume?')) {
      try {
        await axios.delete(`/api/resumes/${id}`);
        onUpdate();
      } catch (error) {
        console.error('Error deleting resume:', error);
      }
    }
  };

  if (resumes.length === 0) {
    return <div>No resumes found. Create your first resume!</div>;
  }

  return (
    <div>
      <h2>Your Resumes</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {resumes.map((resume) => (
          <div key={resume._id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '5px' }}>
            <h3>{resume.title}</h3>
            <p>Created: {new Date(resume.createdAt).toLocaleDateString()}</p>
            <p>Updated: {new Date(resume.updatedAt).toLocaleDateString()}</p>
            
            <div style={{ marginTop: '15px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button onClick={() => onEdit(resume)} style={{ padding: '5px 10px', backgroundColor: '#007bff', color: 'white', border: 'none' }}>
                Edit
              </button>
              <PDFExport resume={resume} />
              <button onClick={() => handleDelete(resume._id)} style={{ padding: '5px 10px', backgroundColor: '#dc3545', color: 'white', border: 'none' }}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResumeList;