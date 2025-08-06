const http = require('http');
const fs = require('fs').promises;

const hostname = 'localhost';
const port = 3000;

const server = http.createServer(async (req, res) => {
    if (req.url === '/read-files') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });

        let output = '';

        output += '--- Reading Files Demonstration ---\n\n';
        
        // --- 1. Using the modern Async/Await pattern ---
        output += '1. Starting Async/Await file read...\n';
        try {
            const data = await fs.readFile('sample.txt', 'utf8');
            output += `Async/Await read successful. File content:\n${data.slice(0, 100)}...\n\n`;
        } catch (err) {
            output += `Async/Await error: ${err.message}\n\n`;
        }

        // --- 2. Demonstrating an error with Async/Await ---
        output += '2. Demonstrating Async/Await error handling (nonExistentFile.txt)...\n';
        try {
            const data = await fs.readFile('nonExistentFile.txt', 'utf8');
            output += 'This line will not run.\n\n';
        } catch (err) {
            output += `Async/Await error handling: File not found error caught! Code: ${err.code}\n\n`;
        }

        res.end(output); // Send the final output to the browser

    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found. Visit /read-files to see the file operations.');
    }
});

server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
    console.log(`Visit http://${hostname}:${port}/read-files to see the output in your browser.`);
});