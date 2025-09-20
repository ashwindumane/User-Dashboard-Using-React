import React from 'react';
import UserCard from './UserCard';

const UserList = ({ users }) => {
  if (users.length === 0) {
    return <div className="text-center">No users found</div>;
  }

  return (
    <div className="user-grid">
      {users.map(user => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
};

export default UserList;