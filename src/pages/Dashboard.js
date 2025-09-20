import React, { useState, useEffect } from 'react';
import { useUsers } from '../context/UserContext';
import UserForm from '../components/UserForm';
import SearchBar from '../components/SearchBar';
import UserList from '../components/UserList';

const Dashboard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { users, loading, error, fetchUsers } = useUsers();

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.company.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    totalUsers: users.length,
    filteredUsers: filteredUsers.length,
    activeUsers: users.filter(u => u.id % 2 === 0).length // Example metric
  };

  if (loading) {
    return (
      <div className="container">
        <div className="header">
          <div className="container">
            <h1>User Dashboard</h1>
          </div>
        </div>
        <div className="container">
          <div className="card">
            <div className="text-center">
              <div className="loading-spinner" style={{ margin: '0 auto', width: '40px', height: '40px', borderWidth: '4px' }}></div>
              <p style={{ marginTop: '16px', color: 'var(--gray-600)' }}>Loading users...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="header">
          <div className="container">
            <h1>User Dashboard</h1>
          </div>
        </div>
        <div className="container">
          <div className="card">
            <div className="text-center">
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚠️</div>
              <h3 style={{ color: 'var(--danger)', marginBottom: '12px' }}>Error Loading Data</h3>
              <p style={{ color: 'var(--gray-600)', marginBottom: '24px' }}>{error}</p>
              <button className="btn btn-primary" onClick={fetchUsers}>
                Try Again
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
          <h1>User Dashboard</h1>
        </div>
      </div>
      
      <div className="container">
        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-number">{stats.totalUsers}</div>
            <div className="stat-label">Total Users</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.filteredUsers}</div>
            <div className="stat-label">Filtered Users</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.activeUsers}</div>
            <div className="stat-label">Active Users</div>
          </div>
        </div>
        
        <div className="search-container">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
          <UserForm />
        </div>
        
        {filteredUsers.length === 0 ? (
          <div className="empty-state">
            <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="45" fill="var(--gray-200)" />
              <text x="50" y="55" textAnchor="middle" fill="var(--gray-400)" fontSize="40">👥</text>
            </svg>
            <h3>No users found</h3>
            <p>Try adjusting your search or create a new user</p>
            <button 
              className="btn btn-primary" 
              onClick={() => setSearchTerm('')}
            >
              Clear Search
            </button>
          </div>
        ) : (
          <UserList users={filteredUsers} />
        )}
      </div>
    </div>
  );
};

export default Dashboard;