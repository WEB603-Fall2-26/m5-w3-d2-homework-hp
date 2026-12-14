export async function requestPosts({ method = 'GET', id, book } = {}) {
  const path = id === undefined ? '/posts' : '/posts/' + encodeURIComponent(id);
  const response = await fetch(path, {
    method,
    headers: book ? { 'Content-Type': 'application/json' } : undefined,
    body: book ? JSON.stringify(book) : undefined
  });
  if (!response.ok) throw new Error('Request failed with status ' + response.status + '.');
  if (method === 'DELETE') return;
  return response.json();
}
