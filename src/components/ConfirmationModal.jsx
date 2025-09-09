import React from 'react';
import Modal from 'react-modal';

Modal.setAppElement('#root');

const ConfirmationModal = ({ message, onConfirm, onCancel }) => (
  <Modal isOpen={true} onRequestClose={onCancel} className="modal">
    <p>{message}</p>
    <div className="modal-actions">
      <button onClick={onConfirm}>Yes</button>
      <button onClick={onCancel}>No</button>
    </div>
  </Modal>
);

export default ConfirmationModal;
