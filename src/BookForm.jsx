import React from 'react';
import { Button, Form, Modal } from 'react-bootstrap';

export default function BookForm({ type, book, busy, error, onClose, onSave }) {
  const action = type === 'create' ? 'Create' : 'Update';

  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const title = data.get('title').trim();
    const author = data.get('author').trim();
    if (title && author) onSave({ title, author });
  }

  return (
    <Modal show onHide={onClose} aria-labelledby="book-form-title">
      <Modal.Header closeButton={!busy}>
        <Modal.Title id="book-form-title">{action} book</Modal.Title>
      </Modal.Header>
      {book ? (
        <Form onSubmit={submit}>
          <Modal.Body>
            <Form.Group className="mb-3" controlId="book-title">
              <Form.Label>Title</Form.Label>
              <Form.Control name="title" defaultValue={book.title} required pattern=".*\S.*" disabled={busy} />
            </Form.Group>
            <Form.Group controlId="book-author">
              <Form.Label>Author</Form.Label>
              <Form.Control name="author" defaultValue={book.author} required pattern=".*\S.*" disabled={busy} />
            </Form.Group>
            {error && <p className="text-danger mt-2 mb-0" role="alert">{error}</p>}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={onClose} disabled={busy}>Cancel</Button>
            <Button type="submit" disabled={busy}>{action}</Button>
          </Modal.Footer>
        </Form>
      ) : (
        <Modal.Body>
          {error ? <p className="text-danger mb-0" role="alert">{error}</p> : <p role="status">Loading book…</p>}
        </Modal.Body>
      )}
    </Modal>
  );
}
