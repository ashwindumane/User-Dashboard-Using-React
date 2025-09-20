import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useUsers } from '../context/UserContext';

const UserDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { users } = useUsers();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const foundUser = users.find(u => u.id === parseInt(id));
    if (foundUser) {
      setUser(foundUser);
    }
    setLoading(false);
  }, [id, users]);

  if (loading) {
    return (
      <div className="container">
        <div className="header">
          <div className="container">
            <h1>User Details</h1>
          </div>
        </div>
        <div className="container">
          <div className="card">
            <div className="text-center">
              <div className="loading-spinner" style={{ margin: '0 auto', width: '40px', height: '40px', borderWidth: '4px' }}></div>
              <p style={{ marginTop: '16px', color: 'var(--gray-600)' }}>Loading user details...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container">
        <div className="header">
          <div className="container">
            <h1>User Not Found</h1>
          </div>
        </div>
        <div className="container">
          <div className="card">
            <div className="text-center">
              <div style={{ fontSize: '64px', marginBottom: '24px' }}>😕</div>
              <h3 style={{ marginBottom: '16px', color: 'var(--gray-800)' }}>User Not Found</h3>
              <p style={{ marginBottom: '24px', color: 'var(--gray-600)' }}>
                The user you're looking for doesn't exist or may have been removed.
              </p>
              <button 
                className="btn btn-primary" 
                onClick={() => navigate('/')}
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

return (
  <div className="container">
    <div className="header">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1>User Details</h1>
          <div className="nav-links">
            <Link to="/" className="nav-link">← Back to Dashboard</Link>
          </div>
        </div>
      </div>
    </div>
    
    <div className="container">
      <div className="card fade-in">
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px' }}>
          <div 
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: `linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: '600',
              fontSize: '32px',
              marginRight: '24px'
            }}
          >
            {user.name.charAt(0)}
          </div>
          <div>
            <h2 style={{ marginBottom: '8px', color: 'var(--gray-800)' }}>{user.name}</h2>
            <p style={{ color: 'var(--gray-600)', fontSize: '16px' }}>@{user.username}</p>
          </div>
        </div>
        
        <div className="user-detail-section">
          <h3>Contact Information</h3>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Email</span>
              <span className="detail-value">
                <a 
                  href={`mailto:${user.email}`}
                  style={{ color: 'var(--primary)', textDecoration: 'none' }}
                >
                  {user.email}
                </a>
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Phone</span>
              <span className="detail-value">
                <a 
                  href={`tel:${user.phone.replace(/\s/g, '')}`}
                  style={{ color: 'var(--primary)', textDecoration: 'none' }}
                >
                  {user.phone}
                </a>
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Website</span>
              <span className="detail-value">
                <a 
                  href={`http://${user.website}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ color: 'var(--primary)', textDecoration: 'none' }}
                >
                  {user.website}
                </a>
              </span>
            </div>
          </div>
        </div>
        
        <div className="user-detail-section">
          <h3>Company</h3>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Name</span>
              <span className="detail-value">{user.company.name}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Catchphrase</span>
              <span className="detail-value" style={{ fontStyle: 'italic' }}>{user.company.catchPhrase}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Business</span>
              <span className="detail-value">{user.company.bs}</span>
            </div>
          </div>
        </div>
        
        <div className="user-detail-section">
          <h3>Address</h3>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Street</span>
              <span className="detail-value">{user.address.street}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Suite</span>
              <span className="detail-value">{user.address.suite}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">City</span>
              <span className="detail-value">{user.address.city}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Zipcode</span>
              <span className="detail-value">{user.address.zipcode}</span>
            </div>
          </div>
        </div>
        
        <div className="user-detail-section">
          <h3>Geo Location</h3>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Latitude</span>
              <span className="detail-value">{user.address.geo.lat}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Longitude</span>
              <span className="detail-value">{user.address.geo.lng}</span>
            </div>
          </div>
        </div>
        
        <div style={{ marginTop: '32px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button 
            className="btn btn-secondary" 
            onClick={() => navigate('/')}
          >
            ← Back to Dashboard
          </button>
          <button 
            className="btn btn-primary"
            onClick={() => window.location.href = `mailto:${user.email}`}
          >
            📧 Email User
          </button>
          <button 
            className="btn btn-primary"
            onClick={() => window.location.href = `tel:${user.phone.replace(/\s/g, '')}`}
          >
            📞 Call User
          </button>
          <button 
            className="btn btn-primary"
            onClick={() => window.open(`https://www.google.com/maps?q=${user.address.geo.lat},${user.address.geo.lng}`, '_blank')}
          >
            🗺️ View on Map
          </button>
        </div>
      </div>
    </div>
  </div>
);

};

export default UserDetails;