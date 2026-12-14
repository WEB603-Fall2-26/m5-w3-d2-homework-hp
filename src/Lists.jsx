import React from 'react';

export default function Lists({ alldata, onUpdate, onDelete }) {
  if (alldata.length === 0) return <p>No books found.</p>;

  return (
    <div className="table-responsive">
      <table className="table table-striped align-middle">
        <thead>
          <tr><th scope="col">#</th><th scope="col">Title</th><th scope="col">Author</th><th scope="col">Update</th><th scope="col">Delete</th></tr>
        </thead>
        <tbody>
          {alldata.map(({ id, title, author }) => (
            <tr key={id}>
              <td>{id}</td><td>{title}</td><td>{author}</td>
              <td><button type="button" className="btn btn-sm btn-outline-primary"
                aria-label={'Update ' + title} onClick={() => onUpdate(id)}>Update</button></td>
              <td><button type="button" className="btn btn-sm btn-outline-danger"
                aria-label={'Delete ' + title} onClick={() => onDelete({ id, title })}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
