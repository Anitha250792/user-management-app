import React, { useState } from 'react';
import Modal from 'react-modal';

Modal.setAppElement('#root');

const EditUserModal = ({ user, onClose, onSave }) => {
  const [formData, setFormData] = useState({ name: user.name, email: user.email });

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    onSave({ ...user, ...formData });
  };

  return (
    <Modal isOpen={true} onRequestClose={onClose} className="modal">
      <h2>Edit User</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" value={formData.name} onChange={handleChange} />
        <input name="email" value={formData.email} onChange={handleChange} />
        <div className="modal-actions">
          <button type="submit">Save</button>
          <button onClick={onClose} type="button">Cancel</button>
        </div>
      </form>
    </Modal>
  );
};

export default EditUserModal;
