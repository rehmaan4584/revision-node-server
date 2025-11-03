import http from "http";
const PORT = 3000;
const server = http.createServer((req, res) => {
    if (req.url === '/' && req.method === 'GET') {
            res.writeHead(200, { 'Content-Type': 'text/plain' });
            res.end('Welcome to the homepage!');
        } else if (req.url === '/api/data' && req.method === 'GET') {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'Here is your data' }));
        } else {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('Not Found');
        }
});


server.listen(PORT,()=>{
    console.log(`server is listening on ${PORT}`);
})