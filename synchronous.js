const http = require('http');
const fs = require('fs');

const hostname= '127.0.0.1';
const port = 3001;

const server =http.createServer((req,res)=>{
    if(req.url==="/"){
        res.writeHead(200,{'Content-Type':'text/plain'});
        res.end('Welcome to my home page');
    }else if(req.url==="/block"){
        const fileContent = fs.readFileSync('sample.txt','utf8');
        res.writeHead(200,{'Content-Type':'text/plain'});
        res.end(`Blocking Operation Completed! File content: \n \n${fileContent}`)
    }else{
        res.writeHead(404,{'Content-Type':'text/plain'});
        res.end('404 Not Found');
    }
});
server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
});