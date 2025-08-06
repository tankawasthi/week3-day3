const http= require('http');
const fs= require('fs');

const hostname='127.0.0.1';
const port=3001;
const server = http.createServer((req, res) => {
    if(req.url==="/"){
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end('Hello welcome back to my home page');
    }else if(req.url==="/non-block"){
        console.log("Received request for /non-block. Starting non-blocking operation...");
        fs.readFile('sample.txt','utf8',(err,data)=>{
            if(err){
                res.writeHead(500,{'content-type':'taxt/plain'});
                res.end('Error reading file');
                return;
            }
             res.writeHead(200, { 'Content-Type': 'text/plain' });
             res.end(`Non-Blocking Operation Completed! File content: \n \n${data}`);
             console.log('Non-blocking operation finished.');
        });

    }else{
        res.writeHead(404, {'Content-Type': 'text/plain'});
        res.end('404 - Not Found');
    }
});
server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});