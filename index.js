const http = require('http');

const port = 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');

  if (req.url === '/about') {
    res.end('About Page\n');
  } else {
    res.end('Hello, this is a basic web app!\n');
  }
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
});