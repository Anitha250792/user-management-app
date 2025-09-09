import React from 'react';

const UserList = ({ users, onEdit, onDelete }) => {
  return (
    <div className="user-list">
      {users.map(user => (
        <div key={user.id} className="user-card">
          <p><strong>{user.name}</strong></p>
          <p>{user.email}</p>
          <div className="actions">
            <button onClick={() => onEdit(user)}>Edit</button>
            <button onClick={() => onDelete(user)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UserList;
