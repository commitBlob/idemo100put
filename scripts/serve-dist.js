/**
 * Serve a build folder the way the live server does: unknown paths get index.html.
 *
 * Usage: node scripts/serve-dist.js <distDir> <port>
 */
const fs = require('fs');
const http = require('http');
const path = require('path');

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.ico': 'image/x-icon' };

function serve(root, port = 0) {
  const server = http.createServer((request, response) => {
    let file = path.join(root, decodeURIComponent(request.url.split('?')[0]));
    if (!file.startsWith(root) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
      file = path.join(root, 'index.html');
    }
    response.writeHead(200, { 'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(response);
  });
  return new Promise(resolve => server.listen(port, '127.0.0.1', () => resolve(server)));
}

module.exports = serve;

if (require.main === module) {
  const [, , dist = 'dist', port = '4300'] = process.argv;
  serve(path.resolve(dist), Number(port));
}
