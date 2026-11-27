module.exports = {
  apps: [{
    name: 'sang-ehsan-api',
    script: './backend/src/server.js',
    cwd: __dirname,
    instances: 'max',
    exec_mode: 'cluster',
    autorestart: true,
    watch: false,
    max_memory_restart: '500M',
    env: { NODE_ENV: 'production', PORT: 5000 },
    // Keep secrets in the deployment environment; never commit credentials here.
  }],
};
