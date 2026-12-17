const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    app: 'second-ia',
    status: 'running',
    message: 'Hello from second-ia!'
  }));
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`second-ia listening on port ${PORT}`);
  });
}

module.exports = server;
