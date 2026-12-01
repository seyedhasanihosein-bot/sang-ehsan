import { mkdir } from 'fs/promises';
import { PORT } from './config/env.js';
import app, { uploadsDirectory } from './app.js';
import { seedAdminUser } from './services/auth.service.js';

async function start() {
  await mkdir(uploadsDirectory, { recursive: true });
  await seedAdminUser();

  const server = app.listen(PORT, () => {
    console.log(`Stone Store server is running on http://localhost:${PORT}`);
  });

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use. Trying port ${PORT + 1}...`);
      server.removeAllListeners();
      app.listen(PORT + 1, () => {
        console.log(`Stone Store server is running on http://localhost:${PORT + 1}`);
      }).on('error', (secondError) => {
        console.error('Unable to start the server.', secondError);
        process.exitCode = 1;
      });
    } else {
      console.error('Unable to start the server.', error);
    }
    process.exitCode = 1;
  });
}

start().catch((error) => {
  console.error('Unable to start the server.', error);
  process.exitCode = 1;
});
