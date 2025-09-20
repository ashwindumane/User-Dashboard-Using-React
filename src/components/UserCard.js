import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const UserCard = ({ user }) => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    navigate(`/user/${user.id}`);
  };

  return (
    <div 
      className="card fade-in" 
      onClick={handleClick} 
      style={{ cursor: 'pointer' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
        <div 
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: `linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: '600',
            fontSize: '18px',
            marginRight: '16px'
          }}
        >
          {user.name.charAt(0)}
        </div>
        <div>
          <h3 style={{ marginBottom: '4px', color: 'var(--gray-800)' }}>{user.name}</h3>
          <p style={{ color: 'var(--gray-600)', fontSize: '14px' }}>@{user.username}</p>
        </div>
      </div>
      
      <div style={{ marginBottom: '16px' }}>
        <p style={{ display: 'flex', alignItems: 'center', marginBottom: '8px', color: 'var(--gray-700)' }}>
          <span style={{ marginRight: '8px' }}>📧</span>
          {user.email}
        </p>
        <p style={{ display: 'flex', alignItems: 'center', marginBottom: '8px', color: 'var(--gray-700)' }}>
          <span style={{ marginRight: '8px' }}>📱</span>
          {user.phone}
        </p>
        <p style={{ display: 'flex', alignItems: 'center', color: 'var(--gray-700)' }}>
          <span style={{ marginRight: '8px' }}>🏢</span>
          {user.company.name}
        </p>
      </div>
      
      <button 
        className="btn btn-primary" 
        style={{ 
          width: '100%',
          transform: isHovered ? 'translateY(-2px)' : 'none',
          transition: 'var(--transition)'
        }}
      >
        View Details
        <span style={{ marginLeft: '8px' }}>→</span>
      </button>
    </div>
  );
};

export default UserCard;