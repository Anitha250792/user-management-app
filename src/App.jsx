import React, { useState, useEffect } from 'react';
import axios from 'axios';
import UserForm from './components/UserForm';
import UserList from './components/UserList';
import EditUserModal from './components/EditUserModal';
import ConfirmationModal from './components/ConfirmationModal';
import './styles.css';

const App = () => {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [deletingUser, setDeletingUser] = useState(null);

  // Fetch users from API
  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));
  }, []);

  const addUser = (user) => {
    setUsers(prev => [...prev, { ...user, id: Date.now() }]);
  };

  const updateUser = (updatedUser) => {
    setUsers(prev => prev.map(u => (u.id === updatedUser.id ? updatedUser : u)));
    setEditingUser(null);
  };

  const deleteUser = () => {
    setUsers(prev => prev.filter(u => u.id !== deletingUser.id));
    setDeletingUser(null);
  };

  return (
    <div className="app-container">
      <h1>User Management System</h1>
      <UserForm addUser={addUser} />
      <UserList
        users={users}
        onEdit={setEditingUser}
        onDelete={setDeletingUser}
      />
      {editingUser && (
        <EditUserModal
          user={editingUser}
          onClose={() => setEditingUser(null)}
          onSave={updateUser}
        />
      )}
      {deletingUser && (
        <ConfirmationModal
          message={`Are you sure you want to delete ${deletingUser.name}?`}
          onConfirm={deleteUser}
          onCancel={() => setDeletingUser(null)}
        />
      )}
    </div>
  );
};

export default App;
