import React from 'react';
import { Button, Modal } from 'react-bootstrap';

export default function DeleteList({ book, busy, error, onClose, onDelete }) {
  return (
    <Modal show onHide={onClose} aria-labelledby="delete-book-title">
      <Modal.Header closeButton={!busy}>
        <Modal.Title id="delete-book-title">Delete book</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p className="mb-0">Delete <strong>{book.title}</strong> from the list?</p>
        {error && <p className="text-danger mt-2 mb-0" role="alert">{error}</p>}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose} disabled={busy}>Cancel</Button>
        <Button variant="danger" onClick={onDelete} disabled={busy}>Delete</Button>
      </Modal.Footer>
    </Modal>
  );
}
