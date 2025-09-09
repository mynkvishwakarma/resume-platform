import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ResumeForm = ({ resume, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    personalDetails: { name: '', email: '', phone: '', address: '', linkedIn: '', summary: '' },
    education: [{ institution: '', degree: '', startYear: '', endYear: '', description: '' }],
    experience: [{ company: '', role: '', startDate: '', endDate: '', description: '' }],
    skills: ['']
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (resume) {
      setFormData(resume);
    }
  }, [resume]);

  const handleInputChange = (section, field, value, index = null) => {
    if (index !== null) {
      const newArray = [...formData[section]];
      newArray[index][field] = value;
      setFormData({ ...formData, [section]: newArray });
    } else if (section === 'personalDetails') {
      setFormData({
        ...formData,
        personalDetails: { ...formData.personalDetails, [field]: value }
      });
    } else {
      setFormData({ ...formData, [field]: value });
    }
  };

  const addArrayItem = (section, template) => {
    setFormData({
      ...formData,
      [section]: [...formData[section], template]
    });
  };

  const removeArrayItem = (section, index) => {
    const newArray = formData[section].filter((_, i) => i !== index);
    setFormData({ ...formData, [section]: newArray });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (resume) {
        await axios.put(`/api/resumes/${resume._id}`, formData);
      } else {
        await axios.post('/api/resumes', formData);
      }
      onClose();
    } catch (error) {
      console.error('Error saving resume:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>{resume ? 'Edit Resume' : 'Create New Resume'}</h2>
        <button onClick={onClose} style={{ padding: '10px 15px', border: 'none', background: '#6c757d', color: 'white' }}>
          Close
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Title */}
        <div style={{ marginBottom: '15px' }}>
          <label>Resume Title:</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => handleInputChange(null, 'title', e.target.value)}
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        {/* Personal Details */}
        <h3>Personal Details</h3>
        {Object.entries(formData.personalDetails).map(([key, value]) => (
          <div key={key} style={{ marginBottom: '10px' }}>
            <label>{key.charAt(0).toUpperCase() + key.slice(1)}:</label>
            <input
              type="text"
              value={value}
              onChange={(e) => handleInputChange('personalDetails', key, e.target.value)}
              style={{ width: '100%', padding: '8px' }}
            />
          </div>
        ))}

        {/* Education */}
        <h3>Education</h3>
        {formData.education.map((edu, index) => (
          <div key={index} style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '15px' }}>
            <h4>Education #{index + 1}</h4>
            {Object.entries(edu).map(([key, value]) => (
              <div key={key} style={{ marginBottom: '10px' }}>
                <label>{key.charAt(0).toUpperCase() + key.slice(1)}:</label>
                <input
                  type="text"
                  value={value}
                  onChange={(e) => handleInputChange('education', key, e.target.value, index)}
                  style={{ width: '100%', padding: '8px' }}
                />
              </div>
            ))}
            <button type="button" onClick={() => removeArrayItem('education', index)} style={{ marginTop: '10px', padding: '5px 10px', backgroundColor: '#dc3545', color: 'white', border: 'none' }}>
              Remove
            </button>
          </div>
        ))}
        <button type="button" onClick={() => addArrayItem('education', { institution: '', degree: '', startYear: '', endYear: '', description: '' })} style={{ marginBottom: '20px', padding: '10px 15px', backgroundColor: '#28a745', color: 'white', border: 'none' }}>
          Add Education
        </button>

        {/* Experience */}
        <h3>Experience</h3>
        {formData.experience.map((exp, index) => (
          <div key={index} style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '15px' }}>
            <h4>Experience #{index + 1}</h4>
            {Object.entries(exp).map(([key, value]) => (
              <div key={key} style={{ marginBottom: '10px' }}>
                <label>{key.charAt(0).toUpperCase() + key.slice(1)}:</label>
                <input
                  type="text"
                  value={value}
                  onChange={(e) => handleInputChange('experience', key, e.target.value, index)}
                  style={{ width: '100%', padding: '8px' }}
                />
              </div>
            ))}
            <button type="button" onClick={() => removeArrayItem('experience', index)} style={{ marginTop: '10px', padding: '5px 10px', backgroundColor: '#dc3545', color: 'white', border: 'none' }}>
              Remove
            </button>
          </div>
        ))}
        <button type="button" onClick={() => addArrayItem('experience', { company: '', role: '', startDate: '', endDate: '', description: '' })} style={{ marginBottom: '20px', padding: '10px 15px', backgroundColor: '#28a745', color: 'white', border: 'none' }}>
          Add Experience
        </button>

        {/* Skills */}
        <h3>Skills</h3>
        {formData.skills.map((skill, index) => (
          <div key={index} style={{ marginBottom: '10px' }}>
            <label>Skill #{index + 1}:</label>
            <input
              type="text"
              value={skill}
              onChange={(e) => {
                const newSkills = [...formData.skills];
                newSkills[index] = e.target.value;
                setFormData({ ...formData, skills: newSkills });
              }}
              style={{ width: '100%', padding: '8px' }}
            />
            <button type="button" onClick={() => removeArrayItem('skills', index)} style={{ marginLeft: '10px', padding: '5px 10px', backgroundColor: '#dc3545', color: 'white', border: 'none' }}>
              Remove
            </button>
          </div>
        ))}
        <button type="button" onClick={() => addArrayItem('skills', '')} style={{ marginBottom: '20px', padding: '10px 15px', backgroundColor: '#28a745', color: 'white', border: 'none' }}>
          Add Skill
        </button>

        <button type="submit" disabled={loading} style={{ padding: '15px 25px', backgroundColor: '#007bff', color: 'white', border: 'none', fontSize: '16px' }}>
          {loading ? 'Saving...' : 'Save Resume'}
        </button>
      </form>
    </div>
  );
};

export default ResumeForm;