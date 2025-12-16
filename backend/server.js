const http = require('http');
const fs = require('fs');
const path = require('path');
const PORT = 3000;

const server = http.createServer((req, res) => {
  const parsed_url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = parsed_url.pathname;

  console.log(pathname, req.method);

  
  if (pathname === '/' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(fs.readFileSync(path.join(__dirname, '../frontend/index.html')));
  }

  else if (pathname === '/script.js' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/javascript' });
    res.end(fs.readFileSync(path.join(__dirname, '../frontend/script.js')));
  }

  else if (pathname === '/style.css' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/css' });
    res.end(fs.readFileSync(path.join(__dirname, '../frontend/style.css')));
  }

  else if (pathname === '/datas' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(fs.readFileSync(path.join(__dirname, 'scores.json')));
  }

  
// post

  else if (pathname === '/save-score' && req.method === 'POST') {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      const newScore = JSON.parse(body);

      const filePath = path.join(__dirname, 'scores.json');
      let scores = [];

      if (fs.existsSync(filePath)) {
        scores = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      }

      scores.push(newScore);

      fs.writeFileSync(filePath, JSON.stringify(scores, null, 2));

      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'Score saved' }));
    });
  }
  else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
