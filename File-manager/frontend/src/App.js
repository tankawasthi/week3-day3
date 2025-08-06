import React, { useState, useEffect } from 'react';
import FileList from './FileList';
import FileEditor from './FileEditor';
import { getFiles, getFileContent } from './api';

export default function App() {
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [content, setContent] = useState('');

  useEffect(() => {
    loadFiles();
  }, []);

  async function loadFiles() {
    const fileList = await getFiles();
    setFiles(fileList);
  }

  async function handleFileClick(filename) {
    const { content } = await getFileContent(filename);
    setSelectedFile(filename);
    setContent(content);
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>📂 File Manager</h1>
      <div style={{ display: 'flex', gap: '20px' }}>
        <FileList files={files} onFileClick={handleFileClick} />
        <FileEditor
          filename={selectedFile}
          content={content}
          onUpdate={loadFiles}
          setContent={setContent}
          setSelectedFile={setSelectedFile}
        />
      </div>
    </div>
  );
}
