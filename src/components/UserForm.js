import React, { useState } from 'react';
import { useUsers } from '../context/UserContext';

const UserForm = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    companyName: '',
    username: ''
  });
  const [errors, setErrors] = useState({});
  const { addUser } = useUsers();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const generateUsername = (name) => {
    return name.toLowerCase().replace(/\s+/g, '');
  };

  const handleNameChange = (e) => {
    const name = e.target.value;
    setFormData({
      ...formData,
      name: name,
      username: generateUsername(name)
    });
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (!/^[A-Za-z ]+$/.test(formData.name)) {
      newErrors.name = 'Name can only contain letters and spaces';
    }
    
    // Username validation
    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    } else if (!/^[a-z0-9]+$/.test(formData.username)) {
      newErrors.username = 'Username can only contain lowercase letters and numbers';
    }
    
    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Phone validation - more flexible Indian format
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^(\+91[\-\s]?)?[6-9]\d{9}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Please enter a valid Indian phone number (10 digits starting with 6-9)';
    }
    
    // Company validation
    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Company name is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const formatPhoneNumber = (phone) => {
    // Remove all non-digit characters except +
    const cleaned = phone.replace(/[^\d+]/g, '');
    
    // If it starts with +91, format as +91 XXXXX XXXXX
    if (cleaned.startsWith('+91') && cleaned.length === 13) {
      return `+91 ${cleaned.slice(3, 8)} ${cleaned.slice(8)}`;
    }
    
    // If it's 10 digits without country code, format as +91 XXXX XXXX
    if (cleaned.length === 10 && !cleaned.startsWith('+')) {
      return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
    }
    
    // Return as is if it doesn't match expected patterns
    return phone;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    // Format phone number before submitting
    const formattedData = {
      ...formData,
      phone: formatPhoneNumber(formData.phone)
    };
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    addUser(formattedData);
    setFormData({
      name: '',
      email: '',
      phone: '',
      companyName: '',
      username: ''
    });
    setErrors({});
    setIsSubmitting(false);
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <button 
        className="btn btn-primary pulse" 
        onClick={() => setIsOpen(true)}
        style={{ display: 'flex', alignItems: 'center' }}
      >
        <span style={{ marginRight: '8px' }}>+</span>
        Create New User
      </button>
    );
  }

  return (
    <div className="card slide-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3 style={{ color: 'var(--primary)' }}>Create New User</h3>
        <button 
          onClick={() => setIsOpen(false)}
          style={{ 
            background: 'none', 
            border: 'none', 
            fontSize: '24px', 
            cursor: 'pointer',
            color: 'var(--gray-600)'
          }}
        >
          ×
        </button>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name (Indian Name) *</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={formData.name}
            onChange={handleNameChange}
            placeholder="e.g., Rajesh Kumar"
          />
          {errors.name && <span style={{ color: 'var(--danger)', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.name}</span>}
        </div>
        
        <div className="form-group">
          <label>Username *</label>
          <input
            type="text"
            name="username"
            className="form-control"
            value={formData.username}
            onChange={handleChange}
            placeholder="e.g., rajeshkumar"
          />
          {errors.username && <span style={{ color: 'var(--danger)', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.username}</span>}
        </div>
        
        <div className="form-group">
          <label>Email *</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={formData.email}
            onChange={handleChange}
            placeholder="e.g., rajesh.kumar@example.in"
          />
          {errors.email && <span style={{ color: 'var(--danger)', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.email}</span>}
        </div>
        
        <div className="form-group">
          <label>Phone (Indian Format) *</label>
          <input
            type="tel"
            name="phone"
            className="form-control"
            value={formData.phone}
            onChange={handleChange}
            placeholder="e.g., +91 98765 43210 or 9876543210"
          />
          {errors.phone && <span style={{ color: 'var(--danger)', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.phone}</span>}
          <div style={{ fontSize: '12px', color: 'var(--gray-600)', marginTop: '4px' }}>
            Accepted formats: +91 XXXXX XXXXX or XXXXXXXXXX (10 digits starting with 6-9)
          </div>
        </div>
        
        <div className="form-group">
          <label>Company Name (Indian Company) *</label>
          <input
            type="text"
            name="companyName"
            className="form-control"
            value={formData.companyName}
            onChange={handleChange}
            placeholder="e.g., Infosys Technologies"
          />
          {errors.companyName && <span style={{ color: 'var(--danger)', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.companyName}</span>}
        </div>
        
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
          <button 
            type="button" 
            className="btn btn-secondary" 
            onClick={() => setIsOpen(false)}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button 
            type="submit" 
            className="btn btn-primary" 
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="loading-spinner"></span>
                Creating...
              </>
            ) : 'Create User'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserForm;