import React, { useState } from 'react';
import { createFile, updateFile, deleteFile } from './api';

export default function FileEditor({
  filename,
  content,
  setContent,
  onUpdate,
  setSelectedFile
}) {
  const [newFileName, setNewFileName] = useState('');

  async function handleSave() {
    if (filename) {
      await updateFile(filename, content);
      alert('✅ File updated');
    }
    onUpdate();
  }

  async function handleCreate() {
    await createFile(newFileName, '');
    setNewFileName('');
    onUpdate();
  }

  async function handleDelete() {
    if (filename) {
      await deleteFile(filename);
      setSelectedFile(null);
      setContent('');
      onUpdate();
    }
  }

  return (
    <div style={{ flex: 1 }}>
      <h3>📝 {filename || 'New File'}</h3>
      {filename && (
        <textarea
          rows="15"
          cols="60"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      )}
      <div style={{ marginTop: '10px' }}>
        {filename && <button onClick={handleSave}>💾 Save</button>}
        {filename && <button onClick={handleDelete}>🗑 Delete</button>}
      </div>
      <hr />
      <h4>Create New File</h4>
      <input
        type="text"
        placeholder="newfile.txt"
        value={newFileName}
        onChange={(e) => setNewFileName(e.target.value)}
      />
      <button onClick={handleCreate}>➕ Create</button>
    </div>
  );
}
