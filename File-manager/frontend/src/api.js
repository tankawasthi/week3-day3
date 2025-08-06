const API = 'http://localhost:5000/files';

export async function getFiles() {
  const res = await fetch(API);
  return res.json();
}

export async function getFileContent(filename) {
  const res = await fetch(`${API}/${filename}`);
  return res.json();
}

export async function createFile(filename, content) {
  await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ filename, content }),
  });
}

export async function updateFile(filename, content) {
  await fetch(`${API}/${filename}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content }),
  });
}

export async function deleteFile(filename) {
  await fetch(`${API}/${filename}`, {
    method: 'DELETE',
  });
}
