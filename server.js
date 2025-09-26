const connect = require('connect');
const http = require('http');
const url = require('url');

const app = connect();

app.use(function (req, res, next) {
  const parsed = url.parse(req.url, true);
  if (parsed.pathname === '/lab2' && req.method === 'GET') {
    const query = parsed.query;
    const method = (query.method || '').toLowerCase();
    const xRaw = query.x;
    const yRaw = query.y;

    if (!method || typeof xRaw === 'undefined' || typeof yRaw === 'undefined') {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Missing parameter: method, x, and y are required' }));
      return;
    }

  
    const x = Number(xRaw);
    const y = Number(yRaw);
    if (Number.isNaN(x) || Number.isNaN(y)) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'x and y must be numbers' }));
      return;
    }

    let result;
    switch (method) {
      case 'add':
        result = x + y;
        break;
      case 'subtract':
        result = x - y;
        break;
      case 'multiply':
        result = x * y;
        break;
      case 'divide':
        if (y === 0) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Division by zero is not allowed' }));
          return;
        }
        result = x / y;
        break;
      default:
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid method. Use add, subtract, multiply, or divide' }));
        return;
    }

    const responseObj = {
      x: String(xRaw),
      y: String(yRaw),
      operation: method,
      result: String(result)
    };

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(responseObj));
  } else {
    next();
  }
});

// 404 handler
app.use(function (req, res) {
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not found');
});

http.createServer(app).listen(3000, () => {
  console.log('Server listening on http://localhost:3000');
});
