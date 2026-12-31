import http from 'node:http';
import { readFile } from 'node:fs/promises';

const types = {
  html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8',
  mjs: 'text/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8', webmanifest: 'application/manifest+json', png: 'image/png', webp: 'image/webp',
};

http.createServer(async (request, response) => {
  const { pathname } = new URL(request.url, 'http://localhost');
  if (pathname === '/') {
    response.writeHead(302, { Location: '/crossflip/' }).end();
    return;
  }
  if (!/^\/crossflip\/(?:[a-z0-9-]+\/)*[a-z0-9.-]*$/.test(pathname)) {
    response.writeHead(404).end();
    return;
  }

  const relative = pathname.slice('/crossflip/'.length) || 'index.html';
  const type = types[relative.split('.').at(-1)];
  if (type) {
    try {
      const content = await readFile(new URL('../site/' + relative, import.meta.url));
      response.writeHead(200, {
        'Content-Type': type,
        'Cache-Control': 'no-cache',
        'X-Content-Type-Options': 'nosniff',
      }).end(content);
      return;
    } catch (error) {
      if (error.code !== 'ENOENT') console.error(error.message);
    }
  }
  response.writeHead(404).end();
}).listen(Number(process.env.PORT ?? 4173), '127.0.0.1');
