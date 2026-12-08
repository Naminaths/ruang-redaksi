import {createServer} from 'vite';
import {createApi, googleClientId, maxRequestBodySize, serverOrigins} from './api.js';
import {openTeamDatabase} from './database.js';

const port = 4473;
const db = openTeamDatabase();
const backend = Bun.serve({
  hostname: '127.0.0.1', port: 0, maxRequestBodySize,
  fetch: createApi(db, {origins: serverOrigins(port), clientId: googleClientId()}),
});
try {
  const vite = await createServer({
    server: {
      host: '127.0.0.1', port, strictPort: true,
      proxy: {'/api': {target: backend.url.origin, changeOrigin: false}},
      fs: {allow: [process.cwd()], deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.data/**', '**/server/**', '**/*.sqlite*']},
    },
  });
  await vite.listen();
  vite.printUrls();
} catch (error) {
  backend.stop(true);
  db.close();
  throw error;
}
