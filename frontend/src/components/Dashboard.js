import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import ResumeList from './ResumeList';
import ResumeForm from './ResumeForm';

const Dashboard = () => {
  const [resumes, setResumes] = useState([]);
  const [selectedResume, setSelectedResume] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const { user, logout } = useAuth();

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const response = await axios.get('/api/resumes');
      setResumes(response.data);
    } catch (error) {
      console.error('Error fetching resumes:', error);
    }
  };

  const handleCreateNew = () => {
    setSelectedResume(null);
    setShowForm(true);
  };

  const handleEdit = (resume) => {
    setSelectedResume(resume);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setSelectedResume(null);
    fetchResumes();
  };

  if (showForm) {
    return <ResumeForm resume={selectedResume} onClose={handleFormClose} />;
  }

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Welcome, {user?.email}</h1>
        <button onClick={logout} style={{ padding: '10px 15px', backgroundColor: '#dc3545', color: 'white', border: 'none' }}>
          Logout
        </button>
      </div>
      
      <button onClick={handleCreateNew} style={{ padding: '10px 15px', backgroundColor: '#28a745', color: 'white', border: 'none', marginBottom: '20px' }}>
        Create New Resume
      </button>

      <ResumeList resumes={resumes} onEdit={handleEdit} onUpdate={fetchResumes} />
    </div>
  );
};

export default Dashboard;