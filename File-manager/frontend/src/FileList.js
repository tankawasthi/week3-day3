import React from 'react';

export default function FileList({ files, onFileClick }) {
  return (
    <div>
      <h3>📄 Files</h3>
      <ul>
        {files.map((file) => (
          <li key={file}>
            <button onClick={() => onFileClick(file)}>{file}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
