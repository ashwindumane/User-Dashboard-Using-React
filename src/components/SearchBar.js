import React, { useState } from 'react';

const SearchBar = ({ value, onChange }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div style={{ flexGrow: 1, maxWidth: '500px', position: 'relative' }}>
      <div style={{ position: 'relative' }}>
        <input
          type="text"
          placeholder="Search users by name, email, or company..."
          className="form-control"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={{
            paddingLeft: '48px',
            background: isFocused ? 'white' : 'var(--gray-100)',
            borderColor: isFocused ? 'var(--primary)' : 'var(--gray-300)'
          }}
        />
        <span style={{
          position: 'absolute',
          left: '16px',
          top: '50%',
          transform: 'translateY(-50%)',
          color: isFocused ? 'var(--primary)' : 'var(--gray-500)'
        }}>
          🔍
        </span>
      </div>
      
      {value && (
        <button
          onClick={() => onChange('')}
          style={{
            position: 'absolute',
            right: '12px',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'none',
            border: 'none',
            color: 'var(--gray-500)',
            cursor: 'pointer',
            fontSize: '18px'
          }}
        >
          ×
        </button>
      )}
    </div>
  );
};

export default SearchBar;