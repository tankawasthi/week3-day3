const http = require('http');
const fs = require('fs').promises;

const hostname = 'localhost';
const port = 3000;

const server = http.createServer(async (req, res) => {
    if (req.url === '/read-files') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });

        let output = '';

        output += '--- Reading Files Demonstration ---\n\n';

        output += '1. Starting Async/Await file read...\n';
        try {
            const data = await fs.readFile('sample.txt', 'utf8');
            output += `Async/Await read successful. File content:\n${data.slice(0, 100)}...\n\n`;
        } catch (err) {
            output += `Async/Await error: ${err.message}\n\n`;
        }

        output += '2. Demonstrating Async/Await error handling (nonExistentFile.txt)...\n';
        try {
            const data = await fs.readFile('nonExistentFile.txt', 'utf8');
            output += 'This line will not run.\n\n';
        } catch (err) {
            output += `Async/Await error handling: File not found error caught! Code: ${err.code}\n\n`;
        }

        res.end(output);

    } else if (req.url === '/write-file') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });

        let output = '';
        output += '--- Writing File Demonstration ---\n\n';

        const contentToWrite = `This is new content written at ${new Date().toISOString()}`;
        const newFileName = 'newFile.txt';

        output += `Attempting to write to ${newFileName}...\n`;

        try {
            await fs.writeFile(newFileName, contentToWrite);
            output += `File '${newFileName}' written successfully!\n`;
            output += `File content: "${contentToWrite}"\n`;
        } catch (err) {
            output += `Error writing file: ${err.message}\n`;
        }

        res.end(output);

    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found. Available routes: /read-files and /write-file');
    }
});

server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
    console.log(`Visit http://${hostname}:${port}/read-files to see file reads.`);
    console.log(`Visit http://${hostname}:${port}/write-file to write a new file.`);
});