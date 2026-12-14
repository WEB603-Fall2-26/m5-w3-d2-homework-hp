import React from 'react';
import Lists from './Lists';
import BookForm from './BookForm';
import DeleteList from './DeleteList';
import { requestPosts } from './api';

export default class App extends React.Component {
  state = { loading: false, alldata: null, error: '', dialog: null, busy: false, dialogError: '' };

  getLists = async () => {
    this.setState({ loading: true, error: '' });
    try {
      const alldata = await requestPosts();
      this.setState({ alldata });
    } catch {
      this.setState({ error: 'Could not load the book list. Check that JSON Server is running and try again.' });
    } finally {
      this.setState({ loading: false });
    }
  };

  openCreate = () => {
    this.setState({ dialog: { type: 'create', book: { title: '', author: '' } }, dialogError: '' });
  };

  openUpdate = async (id) => {
    this.setState({ dialog: { type: 'update', book: null }, busy: true, dialogError: '' });
    try {
      const book = await requestPosts({ id });
      this.setState({ dialog: { type: 'update', book } });
    } catch {
      this.setState({ dialogError: 'Could not load this book. Close the dialog and try again.' });
    } finally {
      this.setState({ busy: false });
    }
  };

  openDelete = (book) => {
    this.setState({ dialog: { type: 'delete', book }, dialogError: '' });
  };

  closeDialog = () => {
    if (!this.state.busy) this.setState({ dialog: null, dialogError: '' });
  };

  saveBook = (book) => {
    const { type, book: current } = this.state.dialog;
    return this.mutate(type === 'create' ? { method: 'POST', book } : {
      method: 'PUT', id: current.id, book
    });
  };

  deleteBook = () => this.mutate({ method: 'DELETE', id: this.state.dialog.book.id });

  mutate = async (options) => {
    if (this.state.busy) return;
    this.setState({ busy: true, dialogError: '' });
    try {
      await requestPosts(options);
      this.setState({ dialog: null });
      await this.getLists();
    } catch {
      this.setState({ dialogError: 'Could not save the change. Check JSON Server and try again.' });
    } finally {
      this.setState({ busy: false });
    }
  };

  render() {
    const { loading, alldata, error, dialog, busy, dialogError } = this.state;
    return (
      <main className="container py-4" style={{ maxWidth: '54rem' }}>
        <h1>Book List</h1>
        <div className="d-flex gap-2 my-3">
          <button type="button" className="btn btn-primary" onClick={this.getLists} disabled={loading || busy}>Get Lists</button>
          <button type="button" className="btn btn-success" onClick={this.openCreate} disabled={loading || busy}>Create</button>
        </div>
        {error && <p className="alert alert-danger" role="alert">{error}</p>}
        {loading ? <p role="status">Loading books…</p> : alldata && <Lists alldata={alldata} onUpdate={this.openUpdate} onDelete={this.openDelete} />}
        {dialog && (dialog.type === 'delete' ? (
          <DeleteList book={dialog.book} busy={busy} error={dialogError}
            onClose={this.closeDialog} onDelete={this.deleteBook} />
        ) : (
          <BookForm type={dialog.type} book={dialog.book} busy={busy} error={dialogError}
            onClose={this.closeDialog} onSave={this.saveBook} />
        ))}
      </main>
    );
  }
}
